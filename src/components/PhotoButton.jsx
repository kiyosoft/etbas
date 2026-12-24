import { useLanguage } from '../i18n.jsx'
import { PHOTOS } from '../data/photos.js'
import Picture from './Picture.jsx'

export default function PhotoButton({ id, onView, sizes, position }) {
  const { t } = useLanguage()
  const photo = PHOTOS.find((p) => p.id === id)
  return (
    <button type="button" className="tap ph" aria-label={`${t('Enlarge photo')}: ${t(photo.alt)}`} onClick={() => onView(id)}>
      <Picture image={photo.image} sizes={sizes} style={position && { objectPosition: position }} />
    </button>
  )
}
