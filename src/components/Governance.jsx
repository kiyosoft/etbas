import { useLanguage } from '../i18n.jsx'
import { STANDARDS } from '../data/content.jsx'
import president from '../images/president.jpg?photo'
import Arrow from './Arrow.jsx'
import Picture from './Picture.jsx'

export default function Governance({ onView }) {
  const { t } = useLanguage()
  return (
    <section className="m-sec" id="company">
      <div className="m-in m-g" style={{ rowGap: 64 }}>
        <div className="c7" style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <h2 className="h2">{t('Governance you can check')}</h2>
          <p className="lead" style={{ maxWidth: '34em', marginBottom: 16 }}>{t('ETBAS is developing governance and member-service arrangements that support transparent representation, coordination and accountable operations.')}</p>
          <ul className="std">
            {STANDARDS.map((s) => (
              <li key={s.title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
                <div><h3 style={{ fontSize: 17, fontWeight: 600 }}>{t(s.title)}</h3><p className="soft">{t(s.text)}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="c5" style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <button type="button" className="tap lead-card" onClick={() => onView('president')}>
            <Picture image={president} alt={t('Video of the President speaking at the launch lectern')} sizes="(max-width: 1020px) 85vw, 38vw" />
            <span>
              <b>{t('Mr. Zewetir Amakel Tadesse')}</b>
              <span className="soft">{t('President, ETBAS')}</span>
              <span className="go">{t('Watch his remarks')} <Arrow /></span>
            </span>
          </button>
          <h2 className="h3" style={{ marginTop: 20 }}>{t('Regional presence')}</h2>
          <ul className="off">
            <li><b style={{ fontWeight: 600 }}>{t('Addis Ababa')}</b><span className="soft">{t('Ethiopia')}<br /><a href="tel:+251999001719">+251 999 001 719</a><br /><a href="tel:+251910240022">+251 910 240 022</a></span></li>
            <li><b style={{ fontWeight: 600 }}>{t('Hargeisa')}</b><span className="soft">{t('Somaliland')}<br /><a href="tel:+252638648412">+252 638 648 412</a></span></li>
          </ul>
          <p className="sm soft">WhatsApp: <a className="ul" href="https://wa.me/251910240022">+251 910 240 022</a> {t('or')} <a className="ul" href="https://wa.me/251988898990">+251 988 898 990</a></p>
        </div>
      </div>
    </section>
  )
}
