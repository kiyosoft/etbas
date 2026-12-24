import { Children, useState } from 'react'

/** A grid on wide screens that becomes a swipeable row with position dots on phones. */
export default function SwipeRow({ className, children }) {
  const items = Children.toArray(children)
  const [current, setCurrent] = useState(0)
  const onScroll = ({ currentTarget: row }) => {
    const max = row.scrollWidth - row.clientWidth
    setCurrent(max > 0 ? Math.round((row.scrollLeft / max) * (items.length - 1)) : 0)
  }
  return (
    <>
      <div className={className} onScroll={onScroll}>{items}</div>
      <div className="dots" aria-hidden="true">
        {items.map((item, i) => <i key={item.key} className={i === current ? 'on' : undefined} />)}
      </div>
    </>
  )
}
