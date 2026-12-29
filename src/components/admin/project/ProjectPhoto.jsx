import Meter from '../Meter'
import './ProjectPhoto.css'

/** Pass children to show something other than the project's single photo. */
export default function ProjectPhoto({ project, children }) {
  const { id, image, progress, stage } = project

  return (
    <section className="project-photo">
      {children ?? <img key={id} src={image} alt="" />}
      <div className="project-photo__progress">
        <p>
          <strong>{progress}%</strong> complete
        </p>
        <Meter value={progress} />
        <p>{stage}</p>
      </div>
    </section>
  )
}
