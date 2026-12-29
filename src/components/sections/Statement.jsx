import statement from '../../assets/images/statement.jpg'
import Reveal from '../ui/Reveal'
import RevealText from '../ui/RevealText'
import './Statement.css'

export default function Statement() {
  return (
    <section className="statement">
      <img className="statement__image" src={statement} alt="" loading="lazy" />
      <div className="statement__content">
        <span className="tag">Built with intent</span>
        <RevealText className="text-h1">One team behind every line and every stone</RevealText>
        <Reveal as="p" className="on-dark-muted">
          The people who draw your home are the people who build it, so nothing gets lost
          between the plan and the site.
        </Reveal>
      </div>
    </section>
  )
}
