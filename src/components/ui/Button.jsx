import { ArrowUpRight } from './Icons'

/** variant: accent | dark | light | outline. `keepArrow` keeps the arrow on mobile too. */
export default function Button({
  href,
  variant = 'accent',
  arrow = false,
  keepArrow = false,
  className = '',
  children,
  ...props
}) {
  const Tag = href ? 'a' : 'button'
  const classes = [
    'btn',
    `btn--${variant}`,
    arrow && 'btn--arrow',
    keepArrow && 'btn--keep-arrow',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} href={href} type={href ? undefined : 'button'} {...props}>
      {children}
      {arrow && (
        <span className="btn__icon">
          <ArrowUpRight size={20} />
        </span>
      )}
    </Tag>
  )
}
