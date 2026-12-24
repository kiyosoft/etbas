import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n.jsx'
import { PHOTOS, VIDEOS } from '../data/photos.js'
import Picture from './Picture.jsx'

/** Full-screen viewer for the photos and the two launch videos. */
export default function Lightbox({ id, onChange, onClose }) {
  const { t } = useLanguage()
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const index = PHOTOS.findIndex((p) => p.id === id)
  const photo = PHOTOS[index]
  const video = VIDEOS.find((v) => v.id === id)
  const caption = t(photo ? photo.alt : video.title)
  const go = (step) => onChange(PHOTOS[(index + step + PHOTOS.length) % PHOTOS.length].id)

  useEffect(() => {
    const opener = document.activeElement
    document.documentElement.classList.add('lock')
    closeButton.current.focus()
    return () => {
      document.documentElement.classList.remove('lock')
      opener?.focus()
    }
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'Escape') onClose()
    else if (photo && e.key === 'ArrowRight') go(1)
    else if (photo && e.key === 'ArrowLeft') go(-1)
    else if (e.key === 'Tab') {
      const buttons = [...dialog.current.querySelectorAll('button')]
      const edge = e.shiftKey ? buttons[0] : buttons.at(-1)
      if (e.target !== edge) return
      e.preventDefault()
      ;(e.shiftKey ? buttons.at(-1) : buttons[0]).focus()
    }
  }

  return (
    <div className="box" role="dialog" aria-modal="true" aria-label={caption} ref={dialog} onKeyDown={onKeyDown}>
      <div className="box__t">
        <p>{photo ? t('{n} of {m}').replace('{n}', index + 1).replace('{m}', PHOTOS.length) : t('Video')}</p>
        <button type="button" className="box__b" ref={closeButton} onClick={onClose}>{t('Close')}</button>
      </div>
      <div className="box__m" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
        {photo
          ? <Picture key={id} image={photo.image} alt={caption} sizes="90vw" eager />
          : <div className="box__v"><iframe src={`https://drive.google.com/file/d/${video.driveId}/preview`} title={caption} allow="autoplay; fullscreen" allowFullScreen /></div>}
      </div>
      <div className="box__f">
        <p>{caption}</p>
        {photo && (
          <div className="box__n">
            <button type="button" className="box__b" onClick={() => go(-1)}>{t('Previous')}</button>
            <button type="button" className="box__b" onClick={() => go(1)}>{t('Next')}</button>
          </div>
        )}
      </div>
    </div>
  )
}
