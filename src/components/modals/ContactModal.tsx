import { useState, useEffect } from 'react'
import { useLang } from '../../context/LangContext'
import { useModal } from '../../context/ModalContext'
import Modal from '../ui/Modal'

export default function ContactModal() {
  const { i18n, lang } = useLang()
  const { open } = useModal()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', msg: '' })

  useEffect(() => {
    if (open !== 'contact') setTimeout(() => { setSent(false); setError(false); setForm({ name: '', email: '', msg: '' }) }, 400)
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.msg, type: 'Quick contact', lang }),
      })
      if (!res.ok) throw new Error()
      setSent(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const inputCls = `w-full bg-white/5 border-2 border-white/12 rounded-xl
    px-4 py-3 text-ink text-[14px] font-inter placeholder:text-ink-faint/60
    focus:outline-none focus:border-mint focus:bg-mint/5
    focus:shadow-[0_0_0_3px_rgb(var(--c-accent)/0.1)] transition-all duration-200 cursor-text`

  return (
    <Modal isOpen={open === 'contact'}>
      {sent ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 rounded-full bg-mint/15 border border-mint/30 flex items-center justify-center mx-auto mb-5">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <path d="M5 14L11.5 20.5L23 8" style={{ stroke: 'rgb(var(--c-accent))' }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="font-bricolage font-bold text-[22px] text-ink mb-2">{i18n.modal_ok_h3}</h3>
          <p className="text-[13.5px] text-ink-dim">{i18n.modal_ok_p}</p>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-4 h-px bg-signal" />
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-mint">{i18n.modal_tag}</span>
          </div>
          <h3 className="font-bricolage font-bold text-[24px] tracking-[-0.02em] text-ink mb-1.5">{i18n.modal_h3}</h3>
          <p className="text-[13.5px] text-ink-dim mb-6 leading-[1.6]">{i18n.modal_sub}</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mb-2">{i18n.modal_name}</label>
              <input type="text" required placeholder={i18n.modal_name_ph}
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls}/>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mb-2">{i18n.ui.form_email}</label>
              <input type="email" required placeholder={i18n.modal_email_ph}
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inputCls}/>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-dim mb-2">{i18n.modal_msg}</label>
              <textarea required rows={4} placeholder={i18n.modal_msg_ph}
                value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))}
                className={`${inputCls} resize-none`}/>
            </div>
            {error && (
              <p className="text-[12.5px] text-red-400 text-center">
                {i18n.ui.form_error}
              </p>
            )}
            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-full bg-signal text-on-signal font-bold text-[15px] mt-1
                hover:bg-signal-deep transition-all disabled:opacity-50
                flex items-center justify-center gap-2">
              {loading ? (
                <><svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round"/>
                </svg>{i18n.ui.form_sending}</>
              ) : i18n.modal_submit}
            </button>
          </form>
        </>
      )}
    </Modal>
  )
}
