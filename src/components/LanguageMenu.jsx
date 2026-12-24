import { useEffect, useRef, useState } from 'react'
import { LANGUAGES, useLanguage } from '../i18n.jsx'

export default function LanguageMenu() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const trigger = useRef(null)
  const current = LANGUAGES.find((l) => l.code === lang)

  useEffect(() => {
    if (!open) return
    const onClick = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [open])

  const close = () => { setOpen(false); trigger.current.focus() }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation()
      close()
      return
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    setOpen(true)
    const options = [...box.current.querySelectorAll('[data-lang]')]
    const at = options.indexOf(document.activeElement)
    const next = at < 0 ? (step > 0 ? 0 : options.length - 1) : (at + step + options.length) % options.length
    // Hidden options can't take focus until the list is shown.
    requestAnimationFrame(() => options[next].focus())
  }

  return (
    <div className={`lang${open ? ' open' : ''}`} ref={box} onKeyDown={onKeyDown}
      onBlur={(e) => { if (e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false) }}>
      <button type="button" className="lang__b" ref={trigger} aria-expanded={open} aria-controls="lang-list"
        aria-label={`${t('Language')}: ${current.name}`} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.6 6 3.6 9s-.6 6-3.6 9c-3-3-3.6-6-3.6-9S9 6 12 3z" />
        </svg>
        <span className="lang__c">{current.short}</span>
        <svg className="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      <div className="lang__l" id="lang-list" role="group" aria-label={t('Language')}>
        {LANGUAGES.map((l) => (
          <button key={l.code} type="button" data-lang={l.code} lang={l.code} aria-pressed={l.code === lang}
            onClick={() => { setLang(l.code); close() }}>{l.name}</button>
        ))}
      </div>
    </div>
  )
}
