import { ArrowUpRight } from './Icons'

export default function LinkArrow({ children, ...props }) {
  return (
    <a className="link-arrow" {...props}>
      <span>{children}</span>
      <ArrowUpRight size={16} />
    </a>
  )
}
