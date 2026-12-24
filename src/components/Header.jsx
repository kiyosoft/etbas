import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n.jsx'
import { NAV, mail } from '../data/content.jsx'
import logo from '../images/logo-header.png?w=276&format=webp&quality=85'
import LanguageMenu from './LanguageMenu.jsx'

export default function Header({ menuOpen, setMenuOpen }) {
  const { t } = useLanguage()
  const toggle = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const root = document.documentElement
    root.classList.add('lock')
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current.focus()
    }
    // The button disappears on wide screens; don't leave the page locked behind an unseen menu.
    const onResize = () => { if (!toggle.current.offsetParent) setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      root.classList.remove('lock')
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen, setMenuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className={`nav${menuOpen ? ' open' : ''}`}>
      <div className="m-in">
        <div className="nav__r">
          <a className="mark" href="#top" onClick={close}><img src={logo} alt="ETBAS" width="138" height="48" /></a>
          <nav className="nav__l" aria-label={t('Main')}>
            {NAV.map(([href, label]) => <a key={href} href={href}>{t(label)}</a>)}
          </nav>
          <div className="nav__a">
            <LanguageMenu />
            <a className="b b--p b--s" href={mail()}>{t('Contact Sales')}</a>
            <button className="nav__m" type="button" ref={toggle} aria-label={t(menuOpen ? 'Close' : 'Menu')}
              aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenuOpen(!menuOpen)}>
              <i /><i /><i />
            </button>
          </div>
        </div>
        <nav className="nav__d" id="menu" aria-label={t('Menu')} inert={!menuOpen}>
          {NAV.map(([href, label], i) => <a key={href} href={href} style={{ '--i': i }} onClick={close}>{t(label)}</a>)}
          <a className="nav__c" href={mail()} style={{ '--i': NAV.length }} onClick={close}>{t('Contact Sales')}</a>
        </nav>
      </div>
    </header>
  )
}
