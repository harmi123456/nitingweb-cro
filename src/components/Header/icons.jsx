function Icon({ children, strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
)

export const MenuIcon = () => (
  <Icon>
    <path d="M4 8h16M4 16h16" />
  </Icon>
)

export const CloseIcon = () => (
  <Icon>
    <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
  </Icon>
)

export const ChevronIcon = () => (
  <Icon>
    <path d="m6 9.5 6 6 6-6" />
  </Icon>
)

export const RocketIcon = () => (
  <Icon strokeWidth={2}>
    <path d="M9 15c-.5-3.5 4-11.5 12-12 0 8-8.5 12.5-12 12Z" />
    <path d="M10.5 9.5H6L3 13l5 .5M14.5 13.5V18L11 21l-.5-5" />
    <path d="M6.5 16.5c-1.5.5-2.5 2-2.5 3.5 1.5 0 3-1 3.5-2.5" />
    <circle cx="15.5" cy="8.5" r="1.25" />
  </Icon>
)
