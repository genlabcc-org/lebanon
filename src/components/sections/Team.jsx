import team from '../../assets/images/team.jpg'
import { BRAND, SERVICES, TEAM, TEAM_POINTS } from '../../data/content'
import LinkArrow from '../ui/LinkArrow'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Team.css'

export default function Team() {
  return (
    <section className="team" id="team">
      <div className="team__intro">
        <div className="team__lead">
          <span className="tag">Our team</span>
          <RevealText className="text-h1">The people behind every home</RevealText>
          <Reveal as="p">
            Architects, engineers and craftspeople who know this country, its climate and
            how to build for both.
          </Reveal>
          <ul className="team__chips">
            {SERVICES.map(({ title }) => (
              <li key={title} className="chip">
                {title}
              </li>
            ))}
          </ul>
        </div>

        <div className="team__image">
          <img src={team} alt="Three builders in hard hats studying plans on site" loading="lazy" />
        </div>

        <ul className="team__points">
          {TEAM_POINTS.map(({ title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.08}>
              <h3 className="text-h3">{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>

      <ul className="team__grid">
        {TEAM.map(({ name, role, field, image }, i) => (
          <Reveal as="li" key={name} delay={i * 0.12}>
            <div className="team__photo">
              <img src={image} alt={name} loading="lazy" />
              <span className="chip chip--glass">{field}</span>
            </div>
            <h3 className="text-h4">{name}</h3>
            <p>{role}</p>
          </Reveal>
        ))}
        <Reveal as="li" delay={0.36} className="team__more">
          <p>Meet the architects and builders behind {BRAND}</p>
          <LinkArrow href="#team">Meet The Team</LinkArrow>
        </Reveal>
      </ul>
    </section>
  )
}
