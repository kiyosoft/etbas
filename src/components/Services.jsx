import { useLanguage } from '../i18n.jsx'
import { SERVICES, mail } from '../data/content.jsx'
import Arrow from './Arrow.jsx'
import PhotoButton from './PhotoButton.jsx'
import SwipeRow from './SwipeRow.jsx'

export default function Services({ onView }) {
  const { t } = useLanguage()
  const more = (subject) => <a className="go" href={mail(subject)}>{t('Learn more')} <Arrow /></a>
  return (
    <section className="m-sec on-band" id="solutions">
      <div className="m-in">
        <div className="m-g">
          <h2 className="h2 c7">{t('Five services that move trade forward')}</h2>
          <p className="lead c5" style={{ alignSelf: 'end' }}>{t('Each one removes a practical obstacle between your business and the market next door.')}</p>
        </div>
        <SwipeRow className="bento">
          <article className="card card--l card--pic" key="matchmaking">
            <PhotoButton id="hands" onView={onView} sizes="(max-width: 1020px) 70vw, 26vw" />
            <div>
              <h3 className="h3" style={{ fontSize: 28, lineHeight: 1.2 }}>{t('Business matchmaking')}</h3>
              <p className="soft">{t('Introductions, business meetings, sector visits and commercial referrals across both markets.')}</p>
              {more('Business matchmaking')}
            </div>
          </article>
          {SERVICES.map((s) => (
            <article className={`card ${s.size}`} key={s.title}>
              <svg viewBox="0 0 28 28" fill="none" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
              <h3 className="h3">{t(s.title)}</h3>
              <p className="soft">{t(s.text)}</p>
              {more(s.subject)}
            </article>
          ))}
        </SwipeRow>
      </div>
    </section>
  )
}
