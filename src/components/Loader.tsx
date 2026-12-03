import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Logo from './Logo'

const KEY = 'inventral-intro-seen'

/** Short brand intro, shown once per browser session. */
export default function Loader() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem(KEY) } catch { return true }
  })

  useEffect(() => {
    if (!show) return
    const t = window.setTimeout(() => {
      setShow(false)
      try { sessionStorage.setItem(KEY, '1') } catch { /* storage unavailable */ }
    }, reduce ? 200 : 1500)
    return () => window.clearTimeout(t)
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" aria-hidden exit={{ opacity: 0, transition: { duration: 0.5 } }}>
          <div className="loader__inner">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              <Logo size={84} animate />
            </motion.div>
            <motion.span className="loader__word" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.6 }}>
              Inventral Tech
            </motion.span>
            <div className="loader__bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: 'easeInOut' }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
