import hero from '../../assets/images/hero.jpg'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <img
        className="hero__image"
        src={hero}
        alt="Modern two-storey home with timber cladding and a pool at dusk"
        fetchPriority="high"
      />
      <div className="hero__content">
        <span className="tag">Custom home builders</span>
        <RevealText as="h1" className="text-display on-dark hero__title">
          {'We build\nhomes rooted\nin Lebanon'}
        </RevealText>
        <Reveal as="p" delay={0.3} className="text-lead on-dark-muted hero__text">
          From the coast to the cedars, we design and build homes with one fixed price and
          one team you know by name.
        </Reveal>
        <Reveal delay={0.45} className="hero__action">
          <Button href="#contact" arrow>
            Book a Consultation
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
