import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n.jsx'

/** The hosted form is heavy, so it loads only when the visitor gets near it. */
export default function ApplicationForm() {
  const { t } = useLanguage()
  const holder = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '600px 0px' })
    observer.observe(holder.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="applyframe" ref={holder}>
      {near && <iframe src="https://feedbyte.io/s/l6n5SPFodkcjoHGzjVZE7?embed=1" title={t('Membership Application')} />}
    </div>
  )
}
