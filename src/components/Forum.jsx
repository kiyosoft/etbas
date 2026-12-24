import { useLanguage } from '../i18n.jsx'
import { FORUM_PROGRAMME, mail } from '../data/content.jsx'

export default function Forum() {
  const { t } = useLanguage()
  return (
    <section className="m-sec" id="investors" style={{ borderBottom: '1px solid #E5E7EB' }}>
      <div className="m-in m-g" style={{ rowGap: 40 }}>
        <div className="c7" style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <p className="soft">{t('Flagship initiative')}</p>
          <h2 className="h2" style={{ maxWidth: '15em' }}>{t('First Ethiopia-Somaliland Trade & Business Forum')}</h2>
          <p className="lead" style={{ maxWidth: '34em' }}>{t('Companies, investors and public institutions from both markets, brought together to meet, exhibit and agree on next steps.')}</p>
          <div style={{ marginTop: 8 }}><a className="b b--p forum__ask" href={mail('Trade and Business Forum')}>{t('Ask About the Forum')}</a></div>
        </div>
        <div className="c5 panel forum">
          <p className="h2" style={{ color: 'var(--accent)', marginBottom: 6 }}>{t('Date to be announced')}</p>
          <p className="soft">{t('Addis Ababa, Ethiopia')}</p>
          <ul>{FORUM_PROGRAMME.map((p) => <li key={p}>{t(p)}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
