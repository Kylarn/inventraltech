import type { HTMLAttributes, PointerEvent } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & { spot?: boolean }

/** Frosted surface. With `spot`, a soft purple light follows the pointer. */
export default function Glass({ spot = true, className = '', onPointerMove, children, ...rest }: Props) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (spot) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    onPointerMove?.(e)
  }
  return (
    <div className={`glass${spot ? ' glass--spot' : ''} ${className}`.trim()} onPointerMove={move} {...rest}>
      {children}
    </div>
  )
}
