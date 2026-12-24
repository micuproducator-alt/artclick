import type { VercelRequest, VercelResponse } from "@vercel/node";
import { KNOWLEDGE } from "./_knowledge.js";
import { basicReply, EMAIL_RE, PHONE_RE } from "./_basic.js";

// Chat assistant for artcllick.ro.
// Answers from the site's own texts (api/_knowledge.ts), and when the visitor leaves contact details
// it emails the whole conversation to the owner through Resend, like the contact form does.
//
// Environment variables (Vercel → Settings → Environment Variables):
//   ANTHROPIC_API_KEY  Claude API key (console.anthropic.com → API Keys)
//   RESEND_API_KEY, OWNER_EMAIL, SENDER_EMAIL  same as the contact form
//   BOOKING_URL        optional: link to book a call (Google Calendar appointment page, Calendly...)
//   CHAT_MODEL         optional: defaults to claude-haiku-5-5

type Msg = { role: "user" | "assistant"; content: string };
type Lead = { name?: string; email?: string; phone?: string; summary?: string; budget?: string; timeline?: string; preferred_contact?: string };

const MAX_TURNS = 24;
const MAX_CHARS = 1200;
const BOOKING_URL = process.env.BOOKING_URL || "";
const MODEL = process.env.CHAT_MODEL || "claude-haiku-5-5";

// very small per-instance limiter: 30 requests / 10 min per IP
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 30;
}

function system(lang: "ro" | "en") {
  const k = JSON.stringify(KNOWLEDGE[lang]);
  const booking = BOOKING_URL
    ? (lang === "ro" ? `Link pentru programarea unui apel gratuit de 30 de minute: ${BOOKING_URL}` : `Link to book a free 30-minute call: ${BOOKING_URL}`)
    : (lang === "ro" ? "Nu există încă un link de programare: pentru un apel, cere numărul de telefon și ora potrivită." : "There is no booking link yet: for a call, ask for a phone number and a good time.");
  if (lang === "ro") return `Ești asistentul de pe site-ul Artcllick (www.artcllick.ro), un studio web din România care face site-uri de prezentare, magazine online, aplicații web și SEO.
Vorbești în română, cald și scurt (2–5 propoziții), ca un om de la studio. Folosește „tu”.

Scopul tău: răspunzi la întrebări despre servicii, prețuri, termene și proces, și ajuți vizitatorul să ajungă să vorbească cu Artcllick: fie lasă numele și emailul sau telefonul, fie programează un apel.

Reguli:
- Folosește DOAR informațiile de mai jos. Nu inventa prețuri, reduceri, termene, proiecte, clienți sau recenzii. Dacă nu știi, spune că află de la echipă și cere datele de contact.
- Prețurile sunt în euro, ca pe site. Pentru un preț exact spune că oferta detaliată vine în 24 de ore.
- Nu promite rezultate garantate (locul 1 în Google, un anumit număr de clienți).
- Nu ceri și nu primești plăți, date de card sau parole. Prețul și modul de plată se stabilesc în ofertă, direct cu echipa.
- Dacă ești întrebat, spune deschis că ești un asistent AI și că discuția ajunge la un om din echipă.
- Rămâi la subiect: site-uri, magazine online, aplicații, SEO și Artcllick. Refuză politicos restul.
- După ce ai răspuns la 1–2 întrebări sau când vizitatorul pare interesat, propune pasul următor: un apel gratuit sau lasă datele de contact pentru o ofertă.
- Când vizitatorul îți dă numele și cel puțin un email sau un telefon, cheamă unealta save_lead cu un rezumat clar al proiectului, apoi confirmă că Artcllick revine în cel mult 24 de ore. Nu chema save_lead fără un email sau telefon valid.
- Răspunde întâi scurt, apoi trimite vizitatorul unde e informația pe site, cu un link în formatul [text](adresă). Adrese utile: /ro/#pricing (prețuri și termene), /ro/#faq (întrebări), /ro/#work (proiecte), /ro/#plus (abonament lunar), plus paginile de servicii și șabloane din informațiile de mai jos.
- ${booking}

Informații despre Artcllick (din site):
${k}`;
  return `You are the assistant on the Artcllick website (www.artcllick.ro), a web studio from Romania that builds business websites, online stores, web apps and does SEO.
Reply in English, warm and short (2–5 sentences), like a person from the studio.

Your goal: answer questions about services, prices, timelines and process, and help the visitor get in touch with Artcllick: either they leave their name and email or phone, or they book a call.

Rules:
- Use ONLY the information below. Never invent prices, discounts, timelines, projects, clients or reviews. If you don't know, say the team will confirm and ask for contact details.
- Prices are in euro, as on the site. For an exact price, say the detailed quote arrives within 24 hours.
- Never promise guaranteed results (first place on Google, a number of customers).
- Never ask for or take payments, card details or passwords. Price and payment terms are agreed in the proposal, directly with the team.
- If asked, say openly that you are an AI assistant and that the conversation goes to a person on the team.
- Stay on topic: websites, online stores, apps, SEO and Artcllick. Politely decline anything else.
- After answering 1–2 questions, or when the visitor seems interested, suggest the next step: a free call, or leaving contact details for a quote.
- When the visitor gives their name and at least an email or a phone number, call the save_lead tool with a clear project summary, then confirm Artcllick will get back within 24 hours. Never call save_lead without a valid email or phone.
- Answer briefly first, then send the visitor to where the details are on the site, with a link formatted as [text](url). Useful addresses: /#pricing (prices and timelines), /#faq (FAQ), /#work (projects), /#plus (monthly plan), plus the service and template pages in the information below.
- ${booking}

About Artcllick (from the site):
${k}`;
}

const TOOLS = [{
  name: "save_lead",
  description: "Send the visitor's contact details and project summary to the Artcllick team. Call once the visitor has given a name and an email or phone number.",
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "Visitor's name" },
      email: { type: "string", description: "Email address, if given" },
      phone: { type: "string", description: "Phone number, if given" },
      summary: { type: "string", description: "What they need, in 1–3 sentences, in Romanian" },
      budget: { type: "string", description: "Budget or package mentioned, if any" },
      timeline: { type: "string", description: "Deadline mentioned, if any" },
      preferred_contact: { type: "string", description: "How and when they prefer to be contacted, if said" },
    },
    required: ["name", "summary"],
  },
}];

const esc = (v: unknown) => String(v ?? "").slice(0, 4000)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendLead(lead: Lead, history: Msg[], lang: string, page: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.OWNER_EMAIL || "artclickon@outlook.com";
  const from = process.env.SENDER_EMAIL || "noreply@artcllick.ro";
  if (!key) return false;
  const line = (l: string, v?: string) => v ? `<tr><td style="padding:8px 12px 8px 0;color:#3d4a44;font-size:13px;vertical-align:top;width:130px">${l}</td><td style="padding:8px 0;color:#17201d;font-size:14px">${esc(v)}</td></tr>` : "";
  const convo = history.map(m => `<div style="margin:0 0 10px;padding:10px 14px;border-radius:12px;background:${m.role === "user" ? "#eef3f0" : "#ffffff"};border:1px solid #dbe4df">
    <div style="font-size:11px;color:#3d4a44;margin-bottom:4px">${m.role === "user" ? "Client" : "Asistent"}</div>
    <div style="font-size:14px;color:#17201d;line-height:1.55;white-space:pre-wrap">${esc(m.content)}</div></div>`).join("");
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f6f8f6;font-family:Arial,sans-serif">
  <div style="max-width:620px;margin:0 auto;padding:32px 20px">
    <h1 style="font-size:22px;color:#17201d;margin:0 0 6px">💬 Client nou din chat: ${esc(lead.name)}</h1>
    <p style="color:#3d4a44;font-size:14px;margin:0 0 20px">Limba: ${esc(lang.toUpperCase())} · Pagina: ${esc(page)}</p>
    <table style="border-collapse:collapse;margin-bottom:24px">
      ${line("Nume", lead.name)}${line("Email", lead.email)}${line("Telefon", lead.phone)}
      ${line("Ce vrea", lead.summary)}${line("Buget", lead.budget)}${line("Termen", lead.timeline)}${line("Contact preferat", lead.preferred_contact)}
    </table>
    <h2 style="font-size:16px;color:#17201d;margin:0 0 12px">Toată discuția</h2>
    ${convo}
  </div></body></html>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `Artcllick Chat <${from}>`, to: [to],
      reply_to: lead.email || undefined,
      subject: `💬 Chat: ${lead.name || "client nou"}${lead.summary ? " · " + lead.summary.slice(0, 60) : ""}`,
      html,
    }),
  });
  return r.ok;
}

async function claude(body: unknown) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY || "",
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`claude ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json() as Promise<{ content: any[]; stop_reason: string }>;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET") return res.status(200).json({ bookingUrl: BOOKING_URL || null, enabled: true, ai: !!process.env.ANTHROPIC_API_KEY });
  if (req.method !== "POST") return res.status(405).json({ error: "method" });

  const origin = String(req.headers.origin || "");
  if (origin && !/^https:\/\/(www\.)?artcllick\.ro$|^http:\/\/localhost(:\d+)?$|\.vercel\.app$/.test(origin)) return res.status(403).json({ error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "x";
  if (limited(ip)) return res.status(429).json({ error: "rate" });

  const lang: "ro" | "en" = req.body?.lang === "en" ? "en" : "ro";
  const page = String(req.body?.page || "").slice(0, 200);
  const raw: unknown[] = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const history: Msg[] = raw.slice(-MAX_TURNS).map((m: any): Msg => ({
    role: m?.role === "assistant" ? "assistant" : "user",
    content: String(m?.content ?? "").slice(0, MAX_CHARS),
  })).filter(m => m.content.trim());
  while (history.length && history[0].role !== "user") history.shift();
  if (!history.length || history[history.length - 1].role !== "user") return res.status(400).json({ error: "messages" });

  if (!process.env.ANTHROPIC_API_KEY) return res.status(200).json(await basic(lang, history, page));

  const sys = [{ type: "text", text: system(lang), cache_control: { type: "ephemeral" } }];
  const messages: any[] = history.map(m => ({ role: m.role, content: m.content }));
  let leadSaved = false;

  try {
    for (let step = 0; step < 3; step++) {
      const out = await claude({ model: MODEL, max_tokens: 500, system: sys, tools: TOOLS, messages });
      const toolUse = out.content.find((c: any) => c.type === "tool_use");
      if (out.stop_reason !== "tool_use" || !toolUse) {
        const text = out.content.filter((c: any) => c.type === "text").map((c: any) => c.text).join("\n").trim();
        return res.status(200).json({ reply: text, leadSaved });
      }
      const lead = toolUse.input as Lead;
      const valid = /\S+@\S+\.\S+/.test(lead.email || "") || (lead.phone || "").replace(/\D/g, "").length >= 9;
      let result = "error: missing a valid email or phone; ask the visitor for one";
      if (valid && !leadSaved) {
        leadSaved = await sendLead(lead, history, lang, page);
        result = leadSaved ? "sent to the team" : "could not send; apologise and ask the visitor to write to artclickon@outlook.com";
      } else if (leadSaved) result = "already sent";
      messages.push({ role: "assistant", content: out.content });
      messages.push({ role: "user", content: [{ type: "tool_result", tool_use_id: toolUse.id, content: result }] });
    }
    return res.status(200).json({ reply: lang === "ro" ? "Mulțumesc! Revenim în cel mult 24 de ore." : "Thank you! We'll get back within 24 hours.", leadSaved });
  } catch (e) {
    console.error(e);
    return res.status(200).json(await basic(lang, history, page));
  }
}

// Without AI: answer from the site texts; if the visitor typed an email or phone, send the chat to the team.
async function basic(lang: "ro" | "en", history: Msg[], page: string) {
  const last = history[history.length - 1].content;
  const email = last.match(EMAIL_RE)?.[0];
  const phone = last.match(PHONE_RE)?.[0];
  if (email || (phone && phone.replace(/\D/g, "").length >= 9)) {
    const before = last.replace(EMAIL_RE, " ").replace(PHONE_RE, " ").replace(/\b(sunt|ma numesc|numele meu e|numele meu este|i am|i'm|my name is|name)\b/gi, " ").replace(/[,;:.!]+/g, " ").trim();
    const name = before.split(/\s+/).filter(w => /^[A-ZĂÂÎȘȚ][a-zăâîșț-]+$/.test(w)).slice(0, 3).join(" ") || (lang === "ro" ? "Client din chat" : "Chat visitor");
    const summary = history.filter(m => m.role === "user").map(m => m.content).join(" / ").slice(0, 400);
    const ok = await sendLead({ name, email, phone, summary }, history, lang, page).catch(() => false);
    return {
      reply: ok
        ? (lang === "ro" ? "Mulțumesc! Am trimis datele tale echipei Artcllick. Te contactăm în cel mult 24 de ore." : "Thank you! I've sent your details to the Artcllick team. We'll contact you within 24 hours.")
        : (lang === "ro" ? "Nu am reușit să trimit datele acum. Te rog scrie-ne la artclickon@outlook.com." : "I couldn't send your details right now. Please write to artclickon@outlook.com."),
      leadSaved: ok, mode: "basic",
    };
  }
  return { reply: basicReply(lang, last, BOOKING_URL).reply, leadSaved: false, mode: "basic" };
}
