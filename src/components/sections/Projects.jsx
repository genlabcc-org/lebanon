import { PROJECTS } from '../../data/content'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Projects.css'

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects__head">
        <span className="tag">Selected work</span>
        <RevealText className="text-h1">Homes we are proud to put our name on</RevealText>
        <Reveal as="p">
          A few of our recent builds from the coast, the valley and the mountains, each one
          designed and delivered by the same team.
        </Reveal>
      </div>

      <ul className="projects__grid swipe-row">
        {PROJECTS.map(({ title, type, image }, i) => (
          <Reveal as="li" key={title} delay={i * 0.12} className="card">
            <div className="card__image">
              <img src={image} alt="" loading="lazy" />
            </div>
            <h3 className="text-h3">{title}</h3>
            <p>{type}</p>
          </Reveal>
        ))}
      </ul>

      <Button href="#projects" arrow keepArrow>
        View All Projects
      </Button>
    </section>
  )
}
