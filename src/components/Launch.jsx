import { useLanguage } from '../i18n.jsx'
import { GALLERY } from '../data/content.jsx'
import Arrow from './Arrow.jsx'
import PhotoButton from './PhotoButton.jsx'
import SwipeRow from './SwipeRow.jsx'

export default function Launch({ onView }) {
  const { t } = useLanguage()
  return (
    <section className="m-sec m-dark" id="case-studies">
      <div className="m-in case">
        <div className="c7"><PhotoButton id="ribbon" onView={onView} sizes="(max-width: 1020px) 90vw, 55vw" /></div>
        <div className="c5 launch__t">
          <p className="sm soft">{t('Featured case study')}</p>
          <h2 className="h2">{t('Two business communities in one room')}</h2>
          <p className="lead">{t('ETBAS opened in Hargeisa with a ribbon cutting, formal addresses and press engagement before a room of invited guests.')}</p>
        </div>
        <div className="c7">
          <p className="state">{t('Stronger trade.')}<br />{t('Stronger partnerships.')}<br />{t('Shared prosperity.')}</p>
        </div>
        <div className="c5" style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <div className="fact"><b>{t('3 September 2026')}</b><span className="soft">{t('Official launch, Serene Sarovar Premiere, Hargeisa')}</span></div>
          <button type="button" className="tap go" onClick={() => onView('highlights')}>{t('Watch the launch highlights')} <Arrow /></button>
        </div>
        <SwipeRow className="c12 gal">
          {GALLERY.map((g) => (
            <PhotoButton key={g.id} id={g.id} position={g.position} onView={onView} sizes="(max-width: 620px) 75vw, 45vw" />
          ))}
        </SwipeRow>
      </div>
    </section>
  )
}
