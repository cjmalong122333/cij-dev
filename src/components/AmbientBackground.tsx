import { useEffect, useRef } from 'react'

interface AmbientBackgroundProps {
  isHome: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseAlpha: number
  phase: number
  speed: number
  warm: boolean
}

function createParticles(width: number, height: number, count: number): Particle[] {
  const particles: Particle[] = []
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.06 - Math.random() * 0.18,
      radius: 0.9 + Math.random() * 1.6,
      baseAlpha: 0.14 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.014,
      warm: i % 3 !== 0,
    })
  }
  return particles
}

export function AmbientBackground({ isHome }: AmbientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ringsRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = reducedMotionQuery.matches

    let width = window.innerWidth
    let height = window.innerHeight
    let lastSeedWidth = width
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = createParticles(
      width,
      height,
      Math.max(24, Math.min(48, Math.floor((width * height) / 36000))),
    )

    const pointer = {
      targetX: width * 0.65,
      targetY: height * 0.45,
      x: width * 0.65,
      y: height * 0.45,
      active: false,
    }

    const resize = () => {
      const nextWidth = window.innerWidth
      const nextHeight = window.innerHeight
      width = nextWidth
      height = nextHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = Math.max(
        24,
        Math.min(48, Math.floor((width * height) / 36000)),
      )
      const widthChangedSignificantly = Math.abs(width - lastSeedWidth) > 48
      if (widthChangedSignificantly && Math.abs(particles.length - targetCount) > 6) {
        lastSeedWidth = width
        particles = createParticles(width, height, targetCount)
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer.targetX = event.clientX
      pointer.targetY = event.clientY
      pointer.active = true
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    resize()

    let rafId = 0
    let tick = 0

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height)

      // Smoothly ease pointer glow and ring parallax
      const idleTargetX = width * 0.68 + Math.cos(tick * 0.005) * width * 0.08
      const idleTargetY = height * 0.42 + Math.sin(tick * 0.004) * height * 0.08
      const goalX = pointer.active ? pointer.targetX : idleTargetX
      const goalY = pointer.active ? pointer.targetY : idleTargetY

      pointer.x += (goalX - pointer.x) * (animate ? 0.045 : 1)
      pointer.y += (goalY - pointer.y) * (animate ? 0.045 : 1)

      if (ringsRef.current) {
        const offsetX = ((pointer.x / Math.max(width, 1)) - 0.5) * -18
        const offsetY = ((pointer.y / Math.max(height, 1)) - 0.5) * -18
        ringsRef.current.style.setProperty('--parallax-x', `${offsetX.toFixed(2)}px`)
        ringsRef.current.style.setProperty('--parallax-y', `${offsetY.toFixed(2)}px`)
      }

      // Soft atmospheric pointer light
      const glowRadius = Math.max(width, height) * 0.34
      const glow = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        glowRadius,
      )
      glow.addColorStop(0, 'rgba(229, 220, 203, 0.075)')
      glow.addColorStop(0.45, 'rgba(229, 220, 203, 0.025)')
      glow.addColorStop(1, 'rgba(229, 220, 203, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      const maxLinkDist = 135
      const pointerInfluenceDist = 170

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]

        if (animate) {
          p.phase += p.speed
          p.x += p.vx + Math.sin(p.phase) * 0.12
          p.y += p.vy

          if (pointer.active) {
            const dx = pointer.x - p.x
            const dy = pointer.y - p.y
            const dist = Math.hypot(dx, dy)
            if (dist > 8 && dist < pointerInfluenceDist) {
              const force = (1 - dist / pointerInfluenceDist) * 0.015
              p.x += dx * force
              p.y += dy * force
            }
          }

          if (p.y < -12) {
            p.y = height + 12
            p.x = Math.random() * width
          }
          if (p.x < -12) p.x = width + 12
          if (p.x > width + 12) p.x = -12
        }

        const pulse = 0.72 + 0.28 * Math.sin(p.phase * 1.4)
        const alpha = p.baseAlpha * pulse

        // Subtle constellation hairlines between close particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j]
          const dx = p.x - other.x
          const dy = p.y - other.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * 0.065
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(229, 220, 203, ${lineAlpha.toFixed(4)})`
            ctx.lineWidth = 0.75
            ctx.stroke()
          }
        }

        // Delicate link to pointer when nearby
        if (pointer.active) {
          const pdx = pointer.x - p.x
          const pdy = pointer.y - p.y
          const pdist = Math.hypot(pdx, pdy)
          if (pdist < pointerInfluenceDist) {
            const linkAlpha = (1 - pdist / pointerInfluenceDist) * 0.11
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.strokeStyle = `rgba(229, 220, 203, ${linkAlpha.toFixed(4)})`
            ctx.lineWidth = 0.75
            ctx.stroke()
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.warm
          ? `rgba(229, 220, 203, ${alpha.toFixed(3)})`
          : `rgba(216, 212, 204, ${(alpha * 0.85).toFixed(3)})`
        ctx.fill()
      }

      if (animate) {
        tick += 1
      }
    }

    const loop = () => {
      if (!document.hidden && !prefersReducedMotion) {
        drawFrame(true)
      }
      rafId = window.requestAnimationFrame(loop)
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches
      if (prefersReducedMotion) {
        drawFrame(false)
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('pointercancel', handlePointerLeave)
    reducedMotionQuery.addEventListener('change', handleMotionChange)

    drawFrame(!prefersReducedMotion)
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('pointercancel', handlePointerLeave)
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return (
    <div className="ambient-stage" aria-hidden="true">
      <div className="ambient-aurora ambient-aurora--one" />
      <div className="ambient-aurora ambient-aurora--two" />
      <canvas ref={canvasRef} className="ambient-canvas" />
      <div className="ambient-grain" />
      <div
        ref={ringsRef}
        className={`ambient-rings${isHome ? ' ambient-rings--home' : ''}`}
      >
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export default AmbientBackground
