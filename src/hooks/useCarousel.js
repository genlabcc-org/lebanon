import { useCallback, useEffect, useRef, useState } from 'react'

/** Tracks a horizontal scroll-snap track: active slide, page count, and moves. */
export function useCarousel() {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [pages, setPages] = useState(1)

  const slideStep = () => {
    const [first, second] = trackRef.current.children
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth
  }

  useEffect(() => {
    const track = trackRef.current
    const update = () => {
      const step = slideStep()
      setPages(Math.round((track.scrollWidth - track.clientWidth) / step) + 1)
      setIndex(Math.round(track.scrollLeft / step))
    }
    const observer = new ResizeObserver(update)
    observer.observe(track)
    track.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', update)
    }
  }, [])

  const goTo = useCallback((next) => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    trackRef.current.scrollTo({
      left: next * slideStep(),
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [])

  return { trackRef, index, pages, goTo }
}
