import { useInView } from '../../hooks/useInView'

/** Fades and lifts its children in the first time they scroll into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}s` }}
      {...props}
    >
      {children}
    </Tag>
  )
}
