import cta from '../../assets/images/cta.jpg'
import { CONTACT } from '../../data/content'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Cta.css'

export default function Cta() {
  return (
    <section className="cta" id="contact">
      <img className="cta__image" src={cta} alt="" loading="lazy" />
      <div className="cta__text">
        <RevealText className="text-h1">{'Let’s build\nyour next home'}</RevealText>
        <Reveal as="p" className="on-dark-muted">
          Tell us about your site and your ideas. We will meet, listen and show you what the
          first step looks like.
        </Reveal>
      </div>
      <Button href={`mailto:${CONTACT.email}`} arrow>
        Book a Consultation
      </Button>
    </section>
  )
}
