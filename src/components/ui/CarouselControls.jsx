import { ChevronLeft, ChevronRight } from './Icons'

/** Dots and arrows for useCarousel. `loop` wraps around at either end. */
export default function CarouselControls({ index, pages, goTo, label, loop = false }) {
  return (
    <div className="carousel__controls">
      <div className="carousel__dots">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            className="carousel__dot"
            aria-label={`${label} ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <div className="carousel__arrows">
        <button
          type="button"
          className="carousel__arrow"
          aria-label="Previous"
          disabled={!loop && index === 0}
          onClick={() => goTo((index - 1 + pages) % pages)}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="carousel__arrow"
          aria-label="Next"
          disabled={!loop && index >= pages - 1}
          onClick={() => goTo((index + 1) % pages)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
