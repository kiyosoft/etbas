import { useLanguage } from '../i18n.jsx'
import { FIGURES, PARTNERS } from '../data/content.jsx'

export default function KeyFigures() {
  const { t } = useLanguage()
  return (
    <section className="figures" aria-label={t('Institutional engagement and key figures')}>
      <div className="m-in">
        <div className="eng">
          <p className="soft">{t('Institutional engagement includes')}</p>
          {PARTNERS.map((name) => <p key={name}><b>{t(name)}</b></p>)}
        </div>
        <dl className="kpi">
          {FIGURES.map((f) => (
            <div key={f.label}><dt><b>{t(f.label)}</b><span className="sm soft">{t(f.note)}</span></dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
