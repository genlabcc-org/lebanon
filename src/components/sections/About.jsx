import about from '../../assets/images/about.jpg'
import { ABOUT_STATS, PROMISES } from '../../data/content'
import Button from '../ui/Button'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__intro">
        <div className="about__lead">
          <span className="tag">About us</span>
          <RevealText className="text-h2">
            We design and build one-of-a-kind homes across Lebanon, staying beside you from
            the first sketch to the day you move in.
          </RevealText>
          <Button href="#services" variant="dark" arrow>
            Learn More
          </Button>
        </div>

        <div className="about__facts">
          <Reveal as="p">
            One written price from day one. One team for the whole build. And workmanship we
            put our name to.
          </Reveal>
          <dl className="about__stats">
            {ABOUT_STATS.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="text-h1">
                  <CountUp value={value} />
                  <sup>+</sup>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="about__image">
        <img src={about} alt="Concrete and timber home lit from inside at dusk" loading="lazy" />
      </div>

      <ol className="about__promises">
        {PROMISES.map(({ title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 0.12}>
            <span className="about__number">0{i + 1}.</span>
            <div>
              <h3 className="text-h3">{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
