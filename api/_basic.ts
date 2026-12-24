import { KNOWLEDGE } from "./_knowledge.js";

// Answers without AI: short replies to the usual questions, built from the site's own texts
// (so prices and timelines stay current), each with a link to the part of the site that has the details.
// Used when ANTHROPIC_API_KEY is not set, or when the AI call fails.

type Lang = "ro" | "en";
type K = any;

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[„”"]/g, "");
const home = (l: Lang) => (l === "ro" ? "/ro/" : "/");
const faq = (k: K, re: RegExp) => (k.faq?.items || []).find((f: any) => re.test(norm(f.q)))?.a as string | undefined;
const plans = (k: K) => (k.packages?.plans || []) as any[];
const euro = (l: Lang, p: string) => (l === "ro" ? `${p} €` : `€${p}`);

export const EMAIL_RE = /[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/i;
export const PHONE_RE = /(?:\+?\d[\d\s().-]{7,}\d)/;

export function basicReply(lang: Lang, text: string, bookingUrl: string): { reply: string; wantsContact: boolean } {
  const k: K = KNOWLEDGE[lang];
  const t = norm(text);
  const ro = lang === "ro";
  const H = home(lang);
  const svc = (k.services || []) as any[];
  const page = (i: number) => (k.service_pages || [])[i]?.url as string | undefined;
  const callLine = bookingUrl
    ? (ro ? `Poți programa direct un apel gratuit: [Programează un apel](${bookingUrl}).` : `You can book a free call right away: [Book a call](${bookingUrl}).`)
    : (ro ? "Dacă vrei, scrie-mi numele și emailul sau telefonul și te contactează echipa în 24 de ore." : "If you like, type your name and email or phone and the team will contact you within 24 hours.");
  const ask = ro ? "\n\nVrei o ofertă exactă? Scrie-mi numele și emailul sau telefonul tău." : "\n\nWant an exact quote? Type your name and your email or phone.";
  const r = (reply: string, wantsContact = false) => ({ reply, wantsContact });

  // greeting
  if (/^(salut|buna|hello|hi|hey|neata|ceau)\b/.test(t) && t.length < 25)
    return r(ro ? "Salut! Întreabă-mă orice despre prețuri, termene, magazine online, SEO sau cum lucrăm." : "Hi! Ask me anything about prices, timelines, online stores, SEO or how we work.");

  // wants to talk / quote / call
  if (/(apel|suna|sunati|telefon|discut|oferta|contact|programa|intalnire|vorbesc|cineva|un om|persoana|\bcall\b|quote|talk|meeting|\bbook\b|someone|human|person)/.test(t) && !/(cat costa|how much|pret)/.test(t))
    return r(`${ro ? "Sigur!" : "Sure!"} ${callLine}${bookingUrl ? (ro ? "\n\nSau scrie-mi aici numele și emailul sau telefonul și îi transmit echipei." : "\n\nOr type your name and email or phone here and I'll pass them to the team.") : ""}`, true);

  // a package named explicitly
  const named = plans(k).find(p => t.includes(norm(p.name)) || t.includes(p.key))
  if (named && !/(cat dureaza|how long|cat timp)/.test(t)) {
    const items = (named.items || []).slice(0, 5).map((x: string) => `• ${x}`).join("\n")
    return r(`${named.name}: ${named.desc}\n${ro ? "Preț" : "Price"}: ${named.key === "premium" ? (ro ? "de la " : "from ") : ""}${euro(lang, named.price)} · ${ro ? "gata în" : "ready in"} ${named.delivery} · ${ro ? "mentenanță gratuită" : "free maintenance"}: ${named.maintenance}\n\n${items}\n\n${ro ? "Lista completă" : "Full list"}: [${named.name}](${H}#pricing)${ask}`)
  }

  // timeline
  if (/(cat dureaza|cat timp|in cat|termen|cand e gata|cand este gata|cand il am|livrare|how long|timeline|deadline|when.*ready|how fast)/.test(t)) {
    const list = plans(k).map(p => `• ${p.name}: ${p.delivery}`).join("\n");
    return r(`${ro ? "Depinde de pachet:" : "It depends on the package:"}\n${list}\n\n${ro ? "Termenul exact îl scriem în ofertă, înainte să începem." : "The exact date goes in writing in the proposal, before we start."} ${ro ? "Detalii" : "Details"}: [${ro ? "pachete și termene" : "packages and timelines"}](${H}#pricing)${ask}`);
  }

  // online store (before price, so "cat costa un magazin" lands here)
  if (/(magazin|shop|e-?commerce|woocommerce|shopify|store|vand online|sell online)/.test(t)) {
    const s = svc[1];
    return r(`${s?.p ?? ""} ${ro ? "Preț" : "Price"}: ${s?.price ?? ""}.\n\n${ro ? "Detalii" : "Details"}: [${s?.h}](${page(1) ?? H})${ask}`);
  }

  // web app
  if (/(aplicatie|aplicatii|dashboard|platforma|app\b|web app|saas)/.test(t)) {
    const s = svc[2];
    return r(`${s?.p ?? ""} ${ro ? "Preț" : "Price"}: ${s?.price ?? ""}.\n\n${ro ? "Vezi exemple" : "See examples"}: [${ro ? "proiecte" : "projects"}](${H}#work)${ask}`);
  }

  // SEO / Google
  if (/(seo|google|cautari|search|maps|rank|prima pagina|first page)/.test(t)) {
    const a = faq(k, /seo/);
    return r(`${a ?? svc[5]?.p ?? ""}\n\n${ro ? "Detalii" : "Details"}: [${svc[5]?.h ?? "SEO"}](${page(2) ?? H})${ask}`);
  }

  // maintenance / hosting / after launch
  if (/(mentenanta|gazduire|hosting|dupa lansare|after launch|maintenance|lunar|monthly|abonament|domeniu|domain)/.test(t) && !/(legat|tied|locked)/.test(t)) {
    const list = (k.packages?.after || []).map((x: any) => `• ${x.k}: ${x.v}`).join("\n");
    return r(`${list}\n\n${ro ? "Detalii" : "Details"}: [${ro ? "ce plătești după lansare" : "what you pay after launch"}](${H}#pricing)`);
  }

  // monthly marketing plan
  if (/(social|postari|posts|marketing|continut|content|newsletter|prezenta online plus)/.test(t)) {
    const p = k.packages;
    return r(`${p?.plus_h}: ${p?.plus_p} ${ro ? "De la" : "From"} ${p?.plus_price} ${p?.plus_unit}. ${p?.plus_note ?? ""}\n\n${ro ? "Detalii" : "Details"}: [${p?.plus_h}](${H}#plus)${ask}`);
  }

  // FAQ topics
  const topics: [RegExp, RegExp][] = [
    [/(tehnic|nu ma pricep|technical|not tech)/, /tehnic|technical/],
    [/(nu.?mi place|nu imi place|modificar|revizi|don.?t like|revision|changes)/, /place|like/],
    [/(legat|al meu|a mea|proprietar|codul|own|tied|lock)/, /legat|tied/],
    [/(upgrade|trec la|mai tarziu|later)/, /esential|essential/],
    [/(oras|orase|tara|strainatate|romania|bucuresti|city|abroad|outside|country)/, /orase|outside/],
  ];
  for (const [q, f] of topics) if (q.test(t)) {
    const a = faq(k, f);
    if (a) return r(`${a}\n\n${ro ? "Mai multe" : "More"}: [${ro ? "întrebări frecvente" : "FAQ"}](${H}#faq)`);
  }

  // what's included / pages
  if (/(ce primesc|ce include|inclus|cate pagini|pagini|what.*(get|include)|included|pages)/.test(t)) {
    const list = plans(k).map(p => `• ${p.name}: ${p.items?.[0] ?? ""}`).join("\n");
    return r(`${list}\n\n${ro ? "Lista completă pentru fiecare pachet" : "Full list for each package"}: [${ro ? "pachete" : "packages"}](${H}#pricing)${ask}`);
  }

  // price
  if (/(cost|pret|tarif|buget|bani|euro|eur\b|€|lei|ieftin|scump|\bprice|how much|budget|cheap|expensive|pachet|package)/.test(t)) {
    const list = plans(k).map(p => `• ${p.name}: ${p.key === "premium" ? (ro ? "de la " : "from ") : ""}${euro(lang, p.price)} (${p.delivery})`).join("\n");
    return r(`${ro ? "Avem trei pachete cu preț fix:" : "We have three fixed-price packages:"}\n${list}\n\n${ro ? "Magazinele online pornesc de la" : "Online stores start at"} ${svc[1]?.price?.replace(/^(de la|from)\s*/i, "")}. ${ro ? "Toate detaliile" : "Everything included"}: [${ro ? "vezi prețurile" : "see prices"}](${H}#pricing)${ask}`);
  }

  // process
  if (/(proces|pasi|etape|cum lucrati|cum decurge|process|steps|how do you work)/.test(t)) {
    const steps = (k.process || []).map((s: any, i: number) => `${i + 1}. ${s.title ?? s.h ?? s.name ?? ""}`).join("\n");
    return r(`${steps}\n\n${ro ? "Detalii pe pagina principală" : "Details on the home page"}: [${ro ? "procesul" : "the process"}](${H})${ask}`);
  }

  // projects / templates
  if (/(proiect|portofoliu|exemple|sablon|sabloane|template|portfolio|projects|work|lucrari|kindcare|ardenstone|kensington)/.test(t)) {
    const tl = (k.templates || []).map((x: any) => `• [${String(x.h1 || x.name).split(':')[0]}](${x.url})`).join("\n");
    return r(`${ro ? "Vezi proiectele live" : "See the live projects"}: [${ro ? "proiecte" : "projects"}](${H}#work)\n\n${ro ? "Șabloanele Webflow:" : "Webflow templates:"}\n${tl}`);
  }

  // payment
  if (/(plata|platesc|avans|card|factura|payment|pay|invoice|deposit)/.test(t))
    return r(ro ? "Prețul și modul de plată se stabilesc în scris, în ofertă, înainte să începem. Prin chat nu se fac plăți." + ask : "The price and payment terms go in writing in the proposal, before we start. No payments are taken in the chat." + ask);

  // fallback
  return r(ro
    ? `Nu am un răspuns exact la asta, dar echipa îți răspunde în 24 de ore. Te pot ajuta rapid cu: prețuri, cât durează un site, magazine online, SEO, mentenanță sau proiecte.\n\n${callLine}`
    : `I don't have an exact answer to that, but the team replies within 24 hours. I can quickly help with: prices, timelines, online stores, SEO, maintenance or projects.\n\n${callLine}`, true);
}
