import { useState } from 'react'
import { useLanguage } from '../i18n.jsx'
import { INDUSTRIES, SUMMARY, mail } from '../data/content.jsx'
import Lattice from './Lattice.jsx'
import RouteMap from './RouteMap.jsx'

export default function Hero() {
  const { t } = useLanguage()
  const [picked, setPicked] = useState(0)
  return (
    <section className="hero">
      <Lattice />
      <div className="m-in m-g">
        <div className="hero__t">
          <span className="eyebrow">{t('Cross-border trade infrastructure')}</span>
          <h1 className="h1">{t('Grow across the border with partners you trust')}</h1>
          <p className="lead" style={{ maxWidth: '36em' }}>{t(SUMMARY)}</p>
          <div className="btns">
            <a className="b b--p" href={mail('Schedule a briefing')}>{t('Schedule a Briefing')}</a>
            <a className="b b--g" href="#case-studies">{t('Explore Case Studies')}</a>
          </div>
        </div>
        <div className="hero__p" id="industries">
          <div className="panel">
            <div className="panel__h">
              <p style={{ fontWeight: 600 }}>{t('Trade corridor')}</p>
              <p className="sm soft">{t('Schematic, not to scale')}</p>
            </div>
            <div className="panel__m"><RouteMap /></div>
            <div className="pick" role="group" aria-label={t('Choose an industry')}>
              {INDUSTRIES.map((item, i) => (
                <button key={item.label} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{t(item.label)}</button>
              ))}
            </div>
            <div className="panel__f" aria-live="polite">
              <p style={{ fontWeight: 600, marginBottom: 4 }}>{t(INDUSTRIES[picked].title)}</p>
              <p className="sm soft">{t(INDUSTRIES[picked].text)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
