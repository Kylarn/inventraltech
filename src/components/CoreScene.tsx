import { useEffect, useRef } from 'react'
import Logo from './Logo'

/** Hero visual: an orbiting system with three glass panels that shift with the pointer. */
export default function CoreScene() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
        el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move) }
  }, [])

  return (
    <div className="scene" ref={ref} aria-hidden>
      <div className="scene__glow" />
      <svg className="scene__rings" viewBox="0 0 560 560">
        <circle cx="280" cy="280" r="120" className="r1" />
        <g className="orbit orbit--a"><circle cx="280" cy="280" r="190" className="r2" /><circle cx="470" cy="280" r="6" className="node" /></g>
        <g className="orbit orbit--b"><circle cx="280" cy="280" r="255" className="r3" /><circle cx="280" cy="25" r="5" className="node node--dim" /><circle cx="60" cy="410" r="4" className="node node--dim" /></g>
      </svg>
      <div className="scene__core"><Logo size={84} animate /></div>

      <div className="scene__card scene__card--a">
        <span className="scene__title">Solutions</span>
        <i style={{ width: '82%' }} /><i style={{ width: '58%' }} /><i style={{ width: '70%' }} /><i className="hi" style={{ width: '40%' }} />
      </div>
      <div className="scene__card scene__card--b">
        <span className="scene__title">Products</span>
        <div className="scene__bars"><b style={{ height: '38%' }} /><b style={{ height: '62%' }} /><b style={{ height: '48%' }} /><b style={{ height: '86%' }} /><b style={{ height: '70%' }} /></div>
      </div>
      <div className="scene__card scene__card--c">
        <span className="scene__title">Research</span>
        <div className="scene__dots"><b /><b /><b /><b /><b /><b /></div>
      </div>
    </div>
  )
}
