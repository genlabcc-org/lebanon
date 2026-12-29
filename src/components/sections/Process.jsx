import process from '../../assets/images/process.jpg'
import { STEPS } from '../../data/content'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Process.css'

export default function Process() {
  return (
    <section className="process">
      <div>
        <span className="tag">Our process</span>
        <div className="process__head">
          <RevealText className="text-h1">How we work</RevealText>
          <Reveal as="p">
            Three clear stages, so you always know what is happening now and what comes next.
          </Reveal>
        </div>
      </div>

      <div className="process__body">
        <div className="process__image">
          <img src={process} alt="Timber frame of a house under construction" loading="lazy" />
        </div>
        <ol className="process__steps">
          {STEPS.map(({ title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.2}>
              <span className="process__number">0{i + 1}.</span>
              <div>
                <h3 className="text-h3">{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
