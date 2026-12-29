const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const icon = (children) =>
  function Icon({ size = 24, ...props }) {
    return (
      <svg {...base} width={size} height={size} {...props}>
        {children}
      </svg>
    )
  }

export const ArrowUpRight = icon(<path d="M17 7 6.75 17.25M8.75 6.75h8.5v8.5" />)
export const ChevronLeft = icon(<path d="m15 18-6-6 6-6" strokeWidth="2" />)
export const ChevronRight = icon(<path d="m9 18 6-6-6-6" strokeWidth="2" />)
export const Pin = icon(
  <>
    <circle cx="12" cy="9.75" r="3" />
    <path d="M19.5 9.75c0 6.75-7.5 12-7.5 12s-7.5-5.25-7.5-12a7.5 7.5 0 0 1 15 0Z" />
  </>,
)
export const Mail = icon(
  <path d="M3 9v9.75c0 .41.34.75.75.75h16.5c.41 0 .75-.34.75-.75V9l-9-6-9 6Zm0 0 7.4 5.25h3.2L21 9M3.2 19.3l7.2-5.05m10.4 5.05-7.2-5.05" />,
)
export const Phone = icon(
  <path d="M15.4 13.6c.2-.14.48-.16.7-.06l4.43 1.98c.3.13.5.45.45.78A4.5 4.5 0 0 1 16.5 20.25 12.75 12.75 0 0 1 3.75 7.5a4.5 4.5 0 0 1 3.93-4.5c.33-.04.65.15.78.45l1.98 4.43c.1.23.08.5-.06.7l-2 2.39a.75.75 0 0 0-.05.73c.77 1.59 2.41 3.21 4 3.98.24.11.52.09.74-.06l2.33-2.02Z" />,
)
export const Instagram = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="4.5" />
    <circle cx="12" cy="12" r="3.75" />
    <circle cx="16.9" cy="7.1" r=".6" fill="currentColor" />
  </>,
)
export const Facebook = icon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.75 8.25h-1.5A2.25 2.25 0 0 0 12 10.5V21M9 13.5h6" />
  </>,
)
export const LinkedIn = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx=".75" />
    <path d="M11.25 10.5v6M8.25 10.5v6M11.25 13.1a2.6 2.6 0 0 1 5.25 0v3.4M8.25 7.5v.01" />
  </>,
)
export const Twitter = icon(
  <path d="M8.25 16.5S3.1 13.5 3.8 5.25c0 0 3.75 3.75 8.2 4.5v-1.5a3.8 3.8 0 0 1 3.75-3.75 3.9 3.9 0 0 1 3.44 2.25h3.31l-3 3C19.1 16 13.87 21 7.5 21c-3 0-3.75-1.13-3.75-1.13s3-1.12 4.5-3.37Z" />,
)
export const Search = icon(<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4" />)
export const HomeIcon = icon(<path d="M4 10.5 12 4l8 6.5V20H4v-9.5ZM9.5 20v-5.5h5V20" />)
export const Briefcase = icon(<path d="M4 8h16v11H4V8Zm5 0V5h6v3M4 13h16" />)
export const Calendar = icon(<path d="M4.5 5.5h15v14h-15v-14Zm0 4.5h15M8.5 3.5v3m7-3v3" />)
export const Users = icon(
  <path d="M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6.5 8c.6-3 3.2-5 6.5-5s5.900 2 6.500 5M16 4.800a3.500 3.500 0 0 1 0 6.400m2.500 3.800c1.600.900 2.600 2.500 3 4.500" />,
)
export const HardHat = icon(<path d="M4 16a8 8 0 0 1 16 0M3 16h18v3H3v-3Zm7-7.500V5h4v3.500M10 12V8.300m4 3.700V8.300" />)
export const LogOut = icon(<path d="M10 4.500H5v15h5M10 12h10m-4-4 4 4-4 4" />)
export const FileIcon = icon(<path d="M6 3.5h8l4 4v13H6v-17Zm8 0v4h4M9 12h6m-6 4h6" />)
export const Wallet = icon(<path d="M4 7.5h16v12H4v-12Zm0 0 11-4v4m5 4.500h-5v3h5" />)
export const Upload = icon(<path d="M12 15V4m-4 4 4-4 4 4M4.500 14v6h15v-6" />)
export const User = icon(<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.500 8.500c.6-3.500 3.700-5.500 7.500-5.500s6.900 2 7.500 5.500" />)
export const Close = icon(<path d="m6 6 12 12M18 6 6 18" />)
