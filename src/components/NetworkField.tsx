import { useEffect, useRef } from 'react'

/** Drifting network of points that lean toward the pointer. Static for reduced motion. */
export default function NetworkField({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, visible = true
    const mouse = { x: -999, y: -999 }
    type P = { x: number; y: number; vx: number; vy: number; r: number }
    let pts: P[] = []

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const b = canvas.getBoundingClientRect()
      w = b.width; h = b.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(90, (w * h) / 15000) * density)
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.4 + 0.6 }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const link = 150
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        if (!reduce) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy)
          if (d < 200 && d > 1) { p.x += (dx / d) * 0.35; p.y += (dy / d) * 0.35 }
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y)
          if (d < link) {
            ctx.strokeStyle = `rgba(167,139,250,${(1 - d / link) * 0.32})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          }
        }
        const near = Math.hypot(mouse.x - p.x, mouse.y - p.y) < 160
        ctx.fillStyle = near ? 'rgba(220,210,255,.95)' : 'rgba(177,151,252,.6)'
        ctx.beginPath(); ctx.arc(p.x, p.y, near ? p.r + 0.8 : p.r, 0, Math.PI * 2); ctx.fill()
      }
    }

    const loop = () => { if (visible && !document.hidden) draw(); raf = requestAnimationFrame(loop) }
    const move = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top }
    const leave = () => { mouse.x = mouse.y = -999 }

    resize()
    if (reduce) draw(); else raf = requestAnimationFrame(loop)
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw() })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [density])

  return <canvas ref={ref} className="net" aria-hidden />
}
