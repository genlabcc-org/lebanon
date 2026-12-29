import { SERVICES } from '../../data/content'
import { useCarousel } from '../../hooks/useCarousel'
import CarouselControls from '../ui/CarouselControls'
import RevealText from '../ui/RevealText'
import './Services.css'

export default function Services() {
  const { trackRef, ...carousel } = useCarousel()

  return (
    <section className="services" id="services">
      <div className="services__head">
        <span className="tag">Our services</span>
        <RevealText className="text-h1">Services we offer</RevealText>
      </div>

      <div className="carousel" role="group" aria-label="Services">
        <ul className="carousel__track services__track" ref={trackRef}>
          {SERVICES.map(({ title, text, image }) => (
            <li key={title} className="card">
              <div className="card__image">
                <img src={image} alt="" loading="lazy" />
              </div>
              <h3 className="text-h3">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <CarouselControls {...carousel} label="Go to service" />
      </div>
    </section>
  )
}
