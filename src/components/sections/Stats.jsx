import stats from '../../assets/images/stats.jpg'
import { STATS } from '../../data/content'
import Button from '../ui/Button'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Stats.css'

export default function Stats() {
  return (
    <section className="stats">
      <img className="stats__image" src={stats} alt="" loading="lazy" />
      <div className="stats__text">
        <RevealText className="text-h2 on-dark">Built well. Built to stay.</RevealText>
        <Reveal as="p" className="on-dark-muted">
          Thoughtful design, honest pricing and a process shaped around you. That is how
          every home we hand over gets made.
        </Reveal>
        <Button href="#projects" variant="light">
          View Our Work
        </Button>
      </div>
      <dl className="stats__list">
        {STATS.map(({ label, ...number }) => (
          <div key={label}>
            <dt className="text-small on-dark-muted">{label}</dt>
            <dd className="text-h2 text-accent">
              <CountUp {...number} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
