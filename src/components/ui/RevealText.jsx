import { Fragment } from 'react'
import { useInView } from '../../hooks/useInView'

/** Brings a heading in word by word with a soft blur. "\n" forces a line break. */
export default function RevealText({ as: Tag = 'h2', className = '', children }) {
  const [ref, inView] = useInView()
  const lines = children.split('\n').map((line) => line.split(' '))
  const startOf = (line) => lines.slice(0, line).flat().length

  return (
    <Tag ref={ref} className={`${className} ${inView ? 'is-visible' : ''}`}>
      {lines.map((words, line) => (
        <Fragment key={line}>
          {line > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {words.map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span
                className="reveal-word"
                style={{ '--delay': `${(startOf(line) + i) * 0.05}s` }}
              >
                {word}
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  )
}
