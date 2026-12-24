import { useLanguage } from '../i18n.jsx'
import { MEMBER_BENEFITS, mail } from '../data/content.jsx'
import ApplicationForm from './ApplicationForm.jsx'
import PhotoButton from './PhotoButton.jsx'

export default function Membership({ onView }) {
  const { t } = useLanguage()
  return (
    <section className="m-sec on-white" id="membership" style={{ borderBottom: '1px solid #E5E7EB' }}>
      <div className="m-in">
        <div className="join__h">
          <h2 className="h2">{t('Built around its members')}</h2>
          <ul className="join__l">{MEMBER_BENEFITS.map((b) => <li key={b}>{t(b)}</li>)}</ul>
        </div>
        <div className="m-g join" id="apply">
          <div className="c5 join__p"><PhotoButton id="round" onView={onView} sizes="(max-width: 1020px) 90vw, 60vw" /></div>
          <div className="c7">
            <div className="join__t">
              <h3 className="h3">{t('Apply for membership')}</h3>
              <p className="soft">{t('Seven short questions, one at a time. Prefer to write?')} <a className="ul" href={mail('Membership')}>info@etbas.org</a></p>
            </div>
            <ApplicationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
