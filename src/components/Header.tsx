import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { primaryNav, routes } from '../lib/routes'
import Logo from './Logo'
import Button from './Button'

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])

  return (
    <header className="header">
      <div className="wrap">
        <div className="header__bar" style={{ position: 'relative', zIndex: 60 }}>
          <Link to="/" className="brand" aria-label="Inventral Tech, home">
            <Logo animate />
            <span>Inventral Tech</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {primaryNav.map((p) => {
              const r = routes.find((x) => x.path === p)!
              return <Link key={p} to={p} aria-current={pathname === p || (p === '/products' && (pathname === '/smart-rentals' || pathname === '/akan')) ? 'page' : undefined}>{r.label}</Link>
            })}
          </nav>
          <div className="header__end">
            <Button to="/contact" small className="header__cta">Start a project</Button>
            <button className="menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
              <span className="menu-btn__bars" aria-hidden />
              <span className="menu-btn__label">{open ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="site-menu" className="sheet" role="dialog" aria-label="Site menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="sheet__grid">
              <nav className="sheet__links" aria-label="All pages">
                {routes.map((r, i) => (
                  <motion.div key={r.path} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                    <Link to={r.path} aria-current={pathname === r.path ? 'page' : undefined}>
                      {r.label}
                      <small>{r.hint}</small>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="sheet__side">
                <p className="metal" style={{ font: '500 clamp(1.4rem,2.4vw,2rem)/1.2 var(--display)', letterSpacing: '-0.02em' }}>Innovating Africa's Digital Future.</p>
                <p className="muted">Software and digital platforms for clients. Products of our own. Research into what comes next.</p>
                <div className="row"><Button to="/contact">Start a project</Button></div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
