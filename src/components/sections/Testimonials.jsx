import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../../data/content'
import { useCarousel } from '../../hooks/useCarousel'
import { useInView } from '../../hooks/useInView'
import CarouselControls from '../ui/CarouselControls'
import RevealText from '../ui/RevealText'
import './Testimonials.css'

const AUTOPLAY_MS = 6000

export default function Testimonials() {
  const { trackRef, ...carousel } = useCarousel()
  const { index, pages, goTo } = carousel
  const [viewRef, inView] = useInView()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!inView || paused) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => goTo((index + 1) % pages), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [inView, paused, index, pages, goTo])

  return (
    <section className="testimonials">
      <div className="testimonials__head">
        <span className="tag">Testimonials</span>
        <RevealText className="text-h1">Trusted by the families we build for</RevealText>
      </div>

      <div
        ref={viewRef}
        className="carousel carousel--dark"
        role="group"
        aria-label="Testimonials"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="carousel__track testimonials__track" ref={trackRef}>
          {TESTIMONIALS.map(({ quote, name, place, image }, i) => (
            <figure
              key={name}
              className={`testimonial ${i === index ? 'is-active' : ''}`}
              aria-hidden={i !== index}
            >
              <img src={image} alt="" loading="lazy" />
              <blockquote className="text-lead">“{quote}”</blockquote>
              <figcaption>
                <span className="testimonial__name">{name}</span>
                <span className="text-small">{place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <CarouselControls {...carousel} label="Go to testimonial" loop />
      </div>
    </section>
  )
}
