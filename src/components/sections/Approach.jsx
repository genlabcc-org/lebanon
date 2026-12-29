import { APPROACH } from '../../data/content'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Approach.css'

export default function Approach() {
  return (
    <section className="approach" id="approach">
      <div className="approach__head">
        <span className="tag">Our approach</span>
        <RevealText className="text-h1">
          {'A clear process.\nA better building experience.'}
        </RevealText>
      </div>

      <ol className="approach__grid">
        {APPROACH.map(({ title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 0.12} className="approach__card">
            <span className="approach__number" aria-hidden="true">
              0{i + 1}
            </span>
            <div className="approach__text">
              <h3 className="text-h3">{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
