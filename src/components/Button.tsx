import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = {
  to?: string
  variant?: 'primary' | 'ghost'
  small?: boolean
  children: ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

export default function Button({ to, variant = 'primary', small, children, className = '', ...rest }: Props) {
  const cls = `btn btn--${variant}${small ? ' btn--sm' : ''} ${className}`.trim()
  if (to) return <Link to={to} className={cls}>{children}</Link>
  return <button className={cls} {...rest}>{children}</button>
}
