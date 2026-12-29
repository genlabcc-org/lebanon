import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'

const DURATION = 1600

export default function CountUp({ value, prefix = '', suffix = '' }) {
  const [ref, inView] = useInView()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView) return
    const instant = matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const t = instant ? 1 : Math.min(Math.max(now - start, 0) / DURATION, 1)
      setShown(Math.round(value * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref}>
      {prefix}
      {shown.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}
