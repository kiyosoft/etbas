const STAR = 'M-24-24H24V24H-24Z M0-34L34 0 0 34-34 0Z M34 0H48M-34 0H-48M0 34V48M0-34V-48M24 24L48 48M-24 24L-48 48M24-24L48-48M-24-24L-48-48'

function Layer({ id, stroke }) {
  return (
    <svg width="100%" height="100%">
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <path d={STAR} transform="translate(48 48)" fill="none" stroke={stroke} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** Star lattice behind the hero, lit by two slow lights. */
export default function Lattice() {
  return (
    <div className="pat" aria-hidden="true">
      <div className="pat__base"><Layer id="lat-a" stroke="#D5D9DF" /></div>
      <div className="pat__glow"><Layer id="lat-b" stroke="var(--accent)" /></div>
      <div className="pat__glow pat__glow--b"><Layer id="lat-c" stroke="var(--accent)" /></div>
    </div>
  )
}
