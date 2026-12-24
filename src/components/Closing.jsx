import { useLanguage } from '../i18n.jsx'
import { mail } from '../data/content.jsx'

export default function Closing() {
  const { t } = useLanguage()
  return (
    <section className="m-dark" aria-label={t('Get started')}>
      <div className="m-in close">
        <div style={{ display: 'grid', gap: 14, flex: '1 1 420px', minWidth: 0 }}>
          <h2 className="h2">{t('Plan your next market with us')}</h2>
          <p className="lead" style={{ maxWidth: '34em' }}>{t('Tell us the sector, the market and the partner you need. We will set up a briefing with the right people.')}</p>
        </div>
        <a className="b b--p" href={mail('Schedule a briefing')}>{t('Schedule a Briefing')}</a>
      </div>
    </section>
  )
}
