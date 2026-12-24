import { useLanguage } from '../i18n.jsx'
import { VALUES } from '../data/content.jsx'
import PhotoButton from './PhotoButton.jsx'

export default function About({ onView }) {
  const { t } = useLanguage()
  return (
    <section className="m-sec on-white" id="about">
      <div className="m-in m-g" style={{ rowGap: 48 }}>
        <figure className="c7 shot">
          <PhotoButton id="stage" onView={onView} sizes="(max-width: 1020px) 80vw, 55vw" />
          <figcaption className="sm soft">{t('Formal address during the official launch in Hargeisa')}</figcaption>
        </figure>
        <div className="c5 about__t">
          <h2 className="h2">{t('Connecting businesses, building prosperity')}</h2>
          <p className="lead">{t('ETBAS was established to strengthen commercial relationships between Ethiopian and Somaliland enterprises. It gives members a platform for networking, trade facilitation and private-sector dialogue.')}</p>
        </div>
        <div className="c12 vm">
          <div><h3 className="h3">{t('Our vision')}</h3><p className="soft">{t('A trusted institutional bridge for Ethiopian-Somaliland trade, investment and cooperation.')}</p></div>
          <div><h3 className="h3">{t('Our mission')}</h3><p className="soft">{t('Connect businesses, facilitate trade, promote partnerships and advocate for efficient cross-border commerce.')}</p></div>
          <div><h3 className="h3">{t('Our values')}</h3><ul className="soft">{VALUES.map((v) => <li key={v}>{t(v)}</li>)}</ul></div>
        </div>
      </div>
    </section>
  )
}
