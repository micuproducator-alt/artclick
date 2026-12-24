import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'

type Msg = { role: 'user' | 'assistant'; content: string }

const T = {
  ro: {
    launcher: 'Întreabă-ne', title: 'Asistent Artcllick', sub: 'Asistent AI · răspunde imediat',
    hello: 'Salut! 👋 Te ajut cu întrebări despre site-uri, magazine online, prețuri și termene. Când vrei, îți programez un apel sau îi transmit echipei datele tale pentru o ofertă în 24 de ore.',
    chips: ['Cât costă un site?', 'În cât timp e gata?', 'Vreau un magazin online', 'Vreau o ofertă'],
    ph: 'Scrie un mesaj…', send: 'Trimite', close: 'Închide chatul', book: 'Programează un apel', form: 'Formular de ofertă',
    typing: 'Asistentul scrie', err: 'Nu am putut răspunde acum. Scrie-ne la artclickon@outlook.com sau folosește formularul.',
    off: 'Chatul nu e încă pornit. Folosește formularul de ofertă: îți răspundem în 24 de ore.',
    saved: 'Am trimis datele tale echipei ✓', privacy: 'Răspunsurile sunt generate cu AI (Anthropic). Echipa primește discuția doar când îți lași datele. Nu scrie parole sau date de card.', policy: 'Confidențialitate', reset: 'Discuție nouă',
  },
  en: {
    launcher: 'Ask us', title: 'Artcllick assistant', sub: 'AI assistant · replies instantly',
    hello: "Hi! 👋 I can help with questions about websites, online stores, prices and timelines. Whenever you're ready, I can book you a call or pass your details to the team for a quote within 24 hours.",
    chips: ['How much is a website?', 'How long does it take?', 'I need an online store', 'I want a quote'],
    ph: 'Type a message…', send: 'Send', close: 'Close chat', book: 'Book a call', form: 'Quote form',
    typing: 'The assistant is typing', err: "I couldn't answer right now. Write to artclickon@outlook.com or use the form.",
    off: "The chat isn't switched on yet. Please use the quote form: we reply within 24 hours.",
    saved: 'Your details were sent to the team ✓', privacy: 'Replies are generated with AI (Anthropic). The team gets the chat only when you leave your details. No passwords or card details, please.', policy: 'Privacy', reset: 'New chat',
  },
}

const KEY = 'artcllick-chat'
const load = (): Msg[] => { try { return JSON.parse(sessionStorage.getItem(KEY) || '[]') } catch { return [] } }
const save = (m: Msg[]) => { try { sessionStorage.setItem(KEY, JSON.stringify(m.slice(-30))) } catch { /* storage blocked */ } }

// Renders a reply: [text](url) links, plain URLs and site paths become links; **bold** is shown as plain text.
function Rich({ text, onNav }: { text: string; onNav: (href: string) => void }) {
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]+)|((?:^|(?<=\s))\/[a-z0-9\-/.#]*[a-z0-9/])/gi
  const out: React.ReactNode[] = []
  let last = 0, m: RegExpExecArray | null, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<span key={i++}>{text.slice(last, m.index).replace(/\*\*(.+?)\*\*/g, '$1')}</span>)
    const href = m[2] || m[3] || m[4]
    const label = m[1] || href
    const ext = /^https?:/.test(href) && !href.includes('artcllick.ro')
    out.push(
      <a key={i++} href={href} target={ext ? '_blank' : undefined} rel={ext ? 'noopener' : undefined} onClick={() => onNav(href)}
        className={m[1] ? 'inline-flex items-center gap-1 my-0.5 px-2.5 py-1 rounded-full bg-[#dff6ea] text-ink font-semibold no-underline hover:bg-[#c9f0dc]'
          : 'underline decoration-[#6ee7a8] decoration-2 underline-offset-2 break-all'}>
        {label}{m[1] && <span aria-hidden="true">→</span>}
      </a>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(<span key={i++}>{text.slice(last).replace(/\*\*(.+?)\*\*/g, '$1')}</span>)
  return <>{out}</>
}

export default function ChatWidget() {
  const { lang } = useLang()
  const { openModal } = useModal()
  const t = T[lang]
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [cfg, setCfg] = useState<{ bookingUrl: string | null; enabled: boolean } | null>(null)
  const [saved, setSaved] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => { setMsgs(load()); const id = setTimeout(() => setShown(true), 1200); return () => clearTimeout(id) }, [])
  useEffect(() => { save(msgs); listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }) }, [msgs, busy])
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    if (!cfg) fetch('/api/chat').then(r => r.ok ? r.json() : null).then(c => setCfg(c ?? { bookingUrl: null, enabled: false })).catch(() => setCfg({ bookingUrl: null, enabled: false }))
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); launcherRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, cfg])

  const send = async (text: string) => {
    const content = text.trim().slice(0, 1200)
    if (!content || busy) return
    const next = [...msgs, { role: 'user' as const, content }]
    setMsgs(next); setInput(''); setBusy(true)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, page: location.pathname, messages: next }),
      })
      const d = await r.json().catch(() => ({}))
      const reply = r.ok && d.reply ? d.reply : (d.error === 'not_configured' ? t.off : t.err)
      if (d.leadSaved) setSaved(true)
      setMsgs(m => [...m, { role: 'assistant', content: reply }])
    } catch {
      setMsgs(m => [...m, { role: 'assistant', content: t.err }])
    } finally { setBusy(false); inputRef.current?.focus() }
  }

  // a link to a section of the page we're on: close the chat so the section is visible
  const onNav = (href: string) => {
    try { const u = new URL(href, location.href); if (u.origin === location.origin && u.pathname === location.pathname) setOpen(false) } catch { /* ignore */ }
  }

  const onSubmit = (e: FormEvent) => { e.preventDefault(); send(input) }
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }
  const policy = '/privacy-policy.html'

  return (
    <>
      {/* launcher */}
      <button ref={launcherRef} type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="chat-panel"
        className={`fixed bottom-4 right-3 xs:bottom-5 xs:right-4 md:bottom-6 md:right-6 z-[160] flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 min-h-[50px]
          rounded-full bg-ink text-bg font-semibold text-[14px] shadow-[0_16px_36px_-12px_rgb(var(--c-shadow)/0.55)] hover:bg-black
          transition-[opacity,transform,background] duration-300 ${shown && !open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <span className="relative w-[38px] h-[38px] rounded-full bg-[#6ee7a8] text-[#0f1f19] flex items-center justify-center" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.6"/></svg>
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#1f9d61] border-2 border-ink" />
        </span>
        {t.launcher}
      </button>

      {/* panel */}
      <div id="chat-panel" role="dialog" aria-modal="false" aria-label={t.title}
        className={`fixed z-[170] inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:right-6 w-full sm:w-[390px] h-[min(640px,100dvh)] sm:h-[min(620px,calc(100dvh-48px))]
          flex flex-col bg-bg sm:rounded-[26px] rounded-t-[24px] border border-[var(--glass-border)] shadow-[0_40px_90px_-30px_rgb(var(--c-shadow)/0.6)] overflow-hidden
          origin-bottom-right transition-[opacity,transform,visibility] duration-300 ${open ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible pointer-events-none'}`}>
        {/* header */}
        <div className="flex items-center gap-3 px-4 py-3.5 bg-card border-b border-[var(--line)]">
          <span className="w-10 h-10 rounded-[13px] bg-[#6ee7a8] text-[#0f1f19] font-bricolage font-extrabold text-[19px] flex items-center justify-center" aria-hidden="true">A</span>
          <div className="flex-1 min-w-0">
            <p className="font-bricolage font-bold text-[15.5px] text-ink leading-tight">{t.title}</p>
            <p className="text-[12px] text-ink-dim flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#1f9d61]" aria-hidden="true" />{t.sub}</p>
          </div>
          {msgs.length > 0 && (
            <button type="button" onClick={() => { setMsgs([]); setSaved(false) }} aria-label={t.reset} title={t.reset}
              className="w-10 h-10 rounded-full flex items-center justify-center text-ink hover:bg-ink/[0.06]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          )}
          <button type="button" onClick={() => { setOpen(false); launcherRef.current?.focus() }} aria-label={t.close}
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink hover:bg-ink/[0.06]">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>

        {/* messages */}
        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3" aria-live="polite">
          <Bubble role="assistant">{t.hello}</Bubble>
          {msgs.length === 0 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {t.chips.map(c => (
                <button key={c} type="button" onClick={() => send(c)}
                  className="px-3.5 py-2 rounded-full border border-ink/20 bg-card text-[13px] text-ink hover:border-ink transition-colors">{c}</button>
              ))}
            </div>
          )}
          {msgs.map((m, i) => <Bubble key={i} role={m.role}>{m.role === 'assistant' ? <Rich text={m.content} onNav={onNav} /> : m.content}</Bubble>)}
          {busy && (
            <div className="self-start px-4 py-3 rounded-[18px] rounded-bl-md bg-card border border-[var(--glass-border)] flex gap-1" role="status" aria-label={t.typing}>
              {[0, 1, 2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-ink/60 animate-bounce" style={{ animationDelay: `${i * 140}ms` }} />)}
            </div>
          )}
          {saved && <p className="self-center text-[12.5px] font-semibold text-ink bg-[#dff6ea] px-3 py-1.5 rounded-full">{t.saved}</p>}
        </div>

        {/* quick actions */}
        <div className="px-4 pt-2 flex gap-2 overflow-x-auto">
          {cfg?.bookingUrl && (
            <a href={cfg.bookingUrl} target="_blank" rel="noopener"
              className="flex-none inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#6ee7a8] text-[#0f1f19] text-[12.5px] font-semibold">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              {t.book}
            </a>
          )}
          <button type="button" onClick={() => { setOpen(false); openModal('quote') }}
            className="flex-none px-3.5 py-2 rounded-full border border-ink/20 text-[12.5px] font-semibold text-ink hover:border-ink">{t.form}</button>
        </div>

        {/* input */}
        <form onSubmit={onSubmit} className="p-3 pt-2">
          <div className="flex items-end gap-2 rounded-[20px] bg-card border border-[var(--glass-border)] focus-within:border-ink/50 pl-4 pr-1.5 py-1.5">
            <label htmlFor="chat-input" className="sr-only">{t.ph}</label>
            <textarea id="chat-input" ref={inputRef} rows={1} value={input} maxLength={1200}
              onChange={e => setInput(e.target.value)} onKeyDown={onKey} placeholder={t.ph}
              className="flex-1 resize-none bg-transparent text-[14.5px] text-ink placeholder:text-ink-dim py-2 max-h-[120px] outline-none" />
            <button type="submit" disabled={busy || !input.trim()} aria-label={t.send}
              className="w-10 h-10 rounded-full bg-ink text-bg flex items-center justify-center disabled:opacity-40 transition-opacity">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </div>
          <p className="text-[11.5px] text-ink-dim mt-2 px-1 leading-snug">{t.privacy} <a href={policy} className="underline underline-offset-2 text-ink">{t.policy}</a></p>
        </form>
      </div>
    </>
  )
}

function Bubble({ role, children }: { role: 'user' | 'assistant'; children: React.ReactNode }) {
  return role === 'user'
    ? <div className="self-end max-w-[85%] px-4 py-2.5 rounded-[18px] rounded-br-md bg-ink text-bg text-[14px] leading-[1.55] whitespace-pre-wrap">{children}</div>
    : <div className="self-start max-w-[88%] px-4 py-2.5 rounded-[18px] rounded-bl-md bg-card border border-[var(--glass-border)] text-ink text-[14px] leading-[1.6] whitespace-pre-wrap">{children}</div>
}
