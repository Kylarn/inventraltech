/** Existing compact UI mark: a central node with one point in orbit. */
export default function Logo({ size = 30, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden focusable="false">
      <defs>
        <linearGradient id="lg-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b197fc" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="11" fill="none" stroke="url(#lg-ring)" strokeWidth="4" />
      <circle cx="20" cy="20" r="3.4" fill="#eceaf3" />
      <g className={animate ? 'logo-orbit' : undefined} style={{ transformOrigin: '20px 20px' }}>
        <circle cx="33" cy="9" r="3.2" fill="#b197fc" />
      </g>
    </svg>
  )
}
