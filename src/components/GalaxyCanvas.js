'use client'
import { useEffect, useRef } from 'react'

// Space galaxy starfield. Stars warp toward/away from the viewer driven by
// scroll velocity (scroll down = fly forward, scroll up = fly backward),
// with a gentle idle drift so it always feels alive. Pure canvas, GPU-cheap.
export default function GalaxyCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, cx = 0, cy = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let running = true

    const STAR_COUNT = window.innerWidth < 768 ? 380 : 700
    const NEBULA = []
    let stars = []

    // scroll-driven speed
    let lastScroll = window.scrollY
    let scrollVel = 0      // smoothed scroll velocity
    let warp = 0           // current travel speed

    const COLORS = ['#ffffff', '#cfe0ff', '#a8c6ff', '#e7d6ff', '#bdf0ff', '#ffe9c4']

    function rand(a, b) { return a + Math.random() * (b - a) }

    function makeStar() {
      return {
        x: rand(-w, w),
        y: rand(-h, h),
        z: rand(1, w),
        pz: 0,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        size: rand(0.6, 1.8),
      }
    }

    function buildNebula() {
      NEBULA.length = 0
      const blobs = window.innerWidth < 768 ? 5 : 8
      const tints = [
        'rgba(120,80,255,0.20)', 'rgba(40,120,255,0.16)',
        'rgba(255,80,200,0.12)', 'rgba(0,200,255,0.12)',
        'rgba(150,60,255,0.16)',
      ]
      for (let i = 0; i < blobs; i++) {
        NEBULA.push({
          x: Math.random(), y: Math.random(),
          r: rand(0.25, 0.6),
          c: tints[(Math.random() * tints.length) | 0],
        })
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cx = w / 2
      cy = h / 2
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = Array.from({ length: STAR_COUNT }, makeStar)
      buildNebula()
    }

    function onScroll() {
      const y = window.scrollY
      const dv = y - lastScroll
      lastScroll = y
      // feed scroll delta into velocity (clamped)
      scrollVel += dv
      if (scrollVel > 120) scrollVel = 120
      if (scrollVel < -120) scrollVel = -120
    }

    function draw() {
      if (!running) return
      // trail fade for motion-blur streaks
      ctx.fillStyle = 'rgba(3,4,12,0.35)'
      ctx.fillRect(0, 0, w, h)

      // nebula glow
      for (const n of NEBULA) {
        const gx = n.x * w, gy = n.y * h, gr = n.r * Math.max(w, h)
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr)
        g.addColorStop(0, n.c)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2)
      }

      // ease scroll velocity back to zero; idle drift keeps a base warp
      scrollVel *= 0.9
      const idle = 1.2
      warp = idle + scrollVel * 0.6

      ctx.save()
      ctx.translate(cx, cy)
      for (const s of stars) {
        s.pz = s.z
        s.z -= warp
        // recycle when star passes the camera or flies too far back
        if (s.z < 1) {
          s.x = rand(-w, w); s.y = rand(-h, h); s.z = w; s.pz = s.z
        } else if (s.z > w) {
          s.x = rand(-w, w); s.y = rand(-h, h); s.z = 1; s.pz = s.z
        }

        const sx = (s.x / s.z) * w
        const sy = (s.y / s.z) * w
        const px = (s.x / s.pz) * w
        const py = (s.y / s.pz) * w
        const r = (1 - s.z / w) * s.size * 2.2

        ctx.beginPath()
        ctx.strokeStyle = s.c
        ctx.globalAlpha = Math.min(1, (1 - s.z / w) + 0.1)
        ctx.lineWidth = Math.max(0.4, r)
        ctx.moveTo(px, py)
        ctx.lineTo(sx, sy)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.restore()

      raf = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    const onVis = () => { running = !document.hidden; if (running) { raf = requestAnimationFrame(draw) } }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(draw)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />
}
