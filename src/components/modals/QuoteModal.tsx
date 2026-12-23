import { useState, useEffect } from 'react'
import { useModal } from '../../context/ModalContext'
import { useLang } from '../../context/LangContext'
import Modal from '../ui/Modal'

type Status = 'idle' | 'loading' | 'success' | 'error'
interface Form { lastName: string; firstName: string; email: string; phone: string; business: string; hasDescription: string; hasLogo: string; deadline: string; pkg: string }
const EMPTY: Form = { lastName:'', firstName:'', email:'', phone:'', business:'', hasDescription:'', hasLogo:'', deadline:'', pkg:'' }

function RadioCard({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 border-2
        ${selected ? 'border-mint bg-mint/12 shadow-[0_0_0_1px_rgb(var(--c-accent)/0.25)]' : 'border-white/15 bg-white/4 hover:border-white/30 hover:bg-white/7'}`}>
      <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${selected ? 'border-signal bg-signal' : 'border-white/40'}`}>
        {selected && <span className="w-[7px] h-[7px] rounded-full bg-bg block" />}
      </span>
      <span className={`text-[13.5px] font-medium ${selected ? 'text-ink' : 'text-ink-dim'}`}>{label}</span>
    </button>
  )
}

function Pill({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className={`px-4 py-2 rounded-full border-2 text-[13px] font-medium transition-all duration-200
        ${selected ? 'border-mint bg-mint/20 text-mint shadow-[0_0_12px_rgb(var(--c-accent)/0.2)]' : 'border-white/15 bg-white/4 text-ink-dim hover:border-white/30 hover:text-ink'}`}>
      {label}
    </button>
  )
}

export default function QuoteModal() {
  const { open, quotePkg } = useModal()
  const { i18n, lang } = useLang()
  const u = i18n.ui
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState<Form>(EMPTY)
  const set = (k: keyof Form, v: string) => setForm(f => ({ ...f, [k]: v }))
  const inp = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, e.target.value)

  // pre-select the package chosen on a pricing card
  useEffect(() => {
    if (open === 'quote' && quotePkg) setForm(f => ({ ...f, pkg: quotePkg }))
  }, [open, quotePkg])

  useEffect(() => {
    if (open !== 'quote') {
      const t = setTimeout(() => { setStep(1); setStatus('idle'); setForm(EMPTY) }, 400)
      return () => clearTimeout(t)
    }
  }, [open])

  const step1Valid = form.lastName && form.firstName && form.email.includes('@') && form.phone

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.business.trim()) return
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email, phone: form.phone,
          business: form.business,
          hasDescription: form.hasDescription,
          hasLogo: form.hasLogo, deadline: form.deadline,
          message: form.business, type: 'Quote request',
          package: form.pkg, lang,
        }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inputCls = `w-full bg-white/5 border-2 border-white/12 rounded-xl px-4 py-3 text-ink text-[14px] font-inter placeholder:text-ink-faint/60 focus:outline-none focus:border-mint focus:bg-mint/5 focus:shadow-[0_0_0_3px_rgb(var(--c-accent)/0.1)] transition-all duration-200 cursor-text`
  const lbl = (t: string) => <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mb-2">{t}</label>

  return (
    <Modal isOpen={open === 'quote'} wide>
      {status === 'success' ? (
        <div className="text-center py-6">
          <div className="relative w-16 h-16 mx-auto mb-5">
            <div className="absolute inset-0 rounded-full bg-mint/20 animate-ping" style={{ animationDuration: '1.8s' }} />
            <div className="relative w-16 h-16 rounded-full bg-mint/15 border border-mint/30 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M5 14L11.5 20.5L23 8" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <h3 className="font-bricolage font-bold text-[24px] text-ink mb-3">{u.q_ok_h}</h3>
          <p className="text-[14px] text-ink-dim leading-[1.75] max-w-[280px] mx-auto mb-6">
            {u.q_ok_p1} <strong className="text-mint">{u.q_ok_p2}</strong>
          </p>
          {[u.q_ok_1, u.q_ok_2, u.q_ok_3].map((t, i) => (
            <div key={i} className="text-[13px] text-mint font-mono mb-1.5">{t}</div>
          ))}
        </div>
      ) : (
        <>
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-px bg-signal" />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-mint">{u.q_tag}</span>
            </div>
            <h3 className="font-bricolage font-bold text-[24px] tracking-[-0.02em] text-ink mb-1.5">{u.q_h}</h3>
            <p className="text-[13.5px] text-ink-dim leading-[1.6]">{u.q_p}</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-7">
            {[{ n: 1, label: i18n.quote_step1 }, { n: 2, label: i18n.quote_step2 }].map(({ n, label }) => {
              const done = step > n; const active = step === n
              return (
                <div key={n} className={`flex items-center gap-2 ${n < 2 ? 'flex-1' : ''}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold flex-shrink-0 border-2 transition-all duration-300
                    ${done ? 'border-signal bg-signal text-on-signal' : active ? 'border-signal bg-mint/15 text-mint' : 'border-white/20 text-ink-faint'}`}>
                    {done ? <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M1.5 6L4.5 9L10.5 3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg> : n}
                  </div>
                  <span className={`text-[12.5px] font-medium ${active || done ? 'text-ink' : 'text-ink-faint'}`}>{label}</span>
                  {n < 2 && <div className="flex-1 h-px mx-1 transition-colors duration-300" style={{ background: done ? 'rgb(var(--c-accent))' : 'rgb(var(--c-overlay)/0.1)' }} />}
                </div>
              )
            })}
          </div>

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>{lbl(u.q_first)}<input type="text" placeholder={u.q_first_ph} autoComplete="given-name" value={form.firstName} onChange={inp('firstName')} className={inputCls}/></div>
                <div>{lbl(u.q_last)}<input type="text" placeholder={u.q_last_ph} autoComplete="family-name" value={form.lastName} onChange={inp('lastName')} className={inputCls}/></div>
              </div>
              <div>{lbl(u.q_email)}<input type="email" placeholder={i18n.modal_email_ph} autoComplete="email" value={form.email} onChange={inp('email')} className={inputCls}/></div>
              <div>
                {lbl(u.q_phone)}
                <input type="tel" placeholder={u.q_phone_ph} autoComplete="tel" value={form.phone} onChange={inp('phone')} className={inputCls}/>
                <p className="text-[11.5px] text-ink-faint mt-1.5">{u.q_phone_hint}</p>
              </div>
              <button type="button" onClick={() => { if (step1Valid) setStep(2) }} disabled={!step1Valid}
                className="w-full py-3.5 rounded-full bg-signal text-on-signal font-bold text-[15px] mt-2
                  hover:bg-signal-deep transition-all disabled:opacity-25">
                {i18n.quote_next}
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={submit} className="flex flex-col gap-5">
              <div>{lbl(u.q_business)}<textarea placeholder={u.q_business_ph} value={form.business} onChange={inp('business')} rows={3} required className={`${inputCls} resize-none`}/></div>
              <div>
                {lbl(u.q_copy)}
                <div className="flex flex-col gap-2">
                  {[u.q_copy_1, u.q_copy_2, u.q_copy_3].map(opt => (
                    <RadioCard key={opt} label={opt} selected={form.hasDescription === opt} onClick={() => set('hasDescription', opt)}/>
                  ))}
                </div>
              </div>
              <div>
                {lbl(u.q_logo)}
                <div className="flex flex-col gap-2">
                  {[u.q_logo_1, u.q_logo_2, u.q_logo_3].map(opt => (
                    <RadioCard key={opt} label={opt} selected={form.hasLogo === opt} onClick={() => set('hasLogo', opt)}/>
                  ))}
                </div>
              </div>
              <div>
                {lbl(u.q_package)}
                <div className="flex flex-wrap gap-2">
                  {[...i18n.pkg.plans.map(p => p.name), i18n.pkg.plus_h, u.q_package_none].map(opt => (
                    <Pill key={opt} label={opt} selected={form.pkg === opt} onClick={() => set('pkg', opt)}/>
                  ))}
                </div>
              </div>
              <div>
                {lbl(u.q_when)}
                <div className="flex flex-wrap gap-2">
                  {[u.q_when_1, u.q_when_2, u.q_when_3, u.q_when_4].map(opt => (
                    <Pill key={opt} label={opt} selected={form.deadline === opt} onClick={() => set('deadline', opt)}/>
                  ))}
                </div>
              </div>

              {status === 'error' && (
                <p className="text-[12.5px] text-red-400 text-center">{u.form_error}</p>
              )}

              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-full border-2 border-white/15 text-ink-dim text-[13.5px] hover:border-white/30 hover:text-ink transition-all flex-shrink-0">
                  {i18n.quote_back}
                </button>
                <button type="submit" disabled={!form.business.trim() || status === 'loading'}
                  className="flex-1 py-3 rounded-full bg-signal text-on-signal font-bold text-[15px]
                    hover:bg-signal-deep transition-all disabled:opacity-25
                    flex items-center justify-center gap-2">
                  {status === 'loading' ? (
                    <><svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round"/>
                    </svg>{u.form_sending}</>
                  ) : u.q_send}
                </button>
              </div>
              <p className="text-center text-[11.5px] text-ink-faint">{u.q_nospam}</p>
            </form>
          )}
        </>
      )}
    </Modal>
  )
}
