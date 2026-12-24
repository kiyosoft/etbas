import { LANGUAGES, useLanguage } from '../i18n.jsx'
import { FOOTER } from '../data/content.jsx'
import logo from '../images/logo-full.png?w=416&format=webp&quality=60'

export default function Footer({ inert }) {
  const { lang, setLang, t } = useLanguage()
  return (
    <footer className="foot" inert={inert}>
      <div className="m-in">
        <div className="foot__g">
          <div style={{ display: 'grid', gap: 14, justifyItems: 'start', alignContent: 'start' }}>
            <img src={logo} alt={t('ETBAS, Ethiopian Trade and Business Association in Somaliland')} width="208" height="172" loading="lazy" style={{ width: 208, height: 'auto' }} />
            <label className="sm" htmlFor="lang" style={{ fontWeight: 600, marginTop: 10 }}>{t('Language and region')}</label>
            <select className="sel" id="lang" value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGUAGES.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
            </select>
          </div>
          {FOOTER.map(([heading, links]) => (
            <nav key={heading} aria-label={t(heading)}>
              <h3>{t(heading)}</h3>
              <ul>{links.map(([href, label]) => <li key={label}><a href={href}>{t(label)}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="foot__b sm soft"><p>{t('© 2026 ETBAS. All rights reserved.')}</p><p>{t('Photos: HIR Media')}</p></div>
      </div>
    </footer>
  )
}
