import { useLanguage } from '../i18n.jsx'

const ROUTE = 'M46 146 L176 112 L240 124 L318 104 L394 48'

export default function RouteMap() {
  const { t } = useLanguage()
  return (
    <svg viewBox="0 0 440 196" role="img" fontFamily="inherit"
      aria-label={t('Schematic route from Addis Ababa through Dire Dawa, Jijiga and Hargeisa to the port of Berbera')}>
      <path d={ROUTE} fill="none" stroke="#111827" strokeWidth="2" />
      <path className="flow" d={ROUTE} pathLength="100" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <g fill="#ffffff" stroke="#111827" strokeWidth="2"><circle cx="176" cy="112" r="5" /><circle cx="240" cy="124" r="5" /><circle cx="394" cy="48" r="5" /></g>
      <g fill="var(--accent)" stroke="#ffffff" strokeWidth="3"><circle cx="46" cy="146" r="9" /><circle cx="318" cy="104" r="9" /></g>
      <g fontSize="13" fontWeight="700" fill="#111827">
        <text x="22" y="176">{t('Addis Ababa')}</text><text x="318" y="134" textAnchor="middle">{t('Hargeisa')}</text>
      </g>
      <g fontSize="12" fontWeight="500" fill="#374151" textAnchor="middle">
        <text x="176" y="96">{t('Dire Dawa')}</text><text x="240" y="150">{t('Jijiga')}</text><text x="394" y="32">{t('Berbera')}</text>
      </g>
    </svg>
  )
}
