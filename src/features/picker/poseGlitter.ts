/**
 * Canvas glitter burst: AI-style sparkles that erupt from behind the doll.
 */

export type GlitterOptions = {
  duration?: number
  count?: number
  colors?: string[]
  /** Scales star radius (1 = pose default). */
  sizeScale?: number
  /** Scales burst velocity (1 = pose default). */
  speedScale?: number
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  spin: number
  angle: number
  size: number
  color: string
  life: number
  twinkle: number
}

const DEFAULT_COLORS = ['#ffe29a', '#ffffff', '#fec526', '#ffd76a', '#fff6d6']

const rand = (min: number, max: number) => min + Math.random() * (max - min)

/** Weighted sizes: many medium, some large, a few huge. */
const pickSize = (scale: number) => {
  const roll = Math.random()
  if (roll < 0.4) return rand(7, 12) * scale
  if (roll < 0.8) return rand(13, 22) * scale
  return rand(24, 36) * scale
}

const spawn = (
  width: number,
  height: number,
  count: number,
  colors: string[],
  sizeScale: number,
  speedScale: number
): Particle[] => {
  const cx = width / 2
  const cy = height / 2
  const particles: Particle[] = []

  for (let i = 0; i < count; i += 1) {
    const theta = rand(0, Math.PI * 2)
    const speed = rand(280, 780) * speedScale
    particles.push({
      // Tight cluster under the doll so they read as coming from behind.
      x: cx + rand(-14, 14) * sizeScale,
      y: cy + rand(-10, 18) * sizeScale,
      vx: Math.cos(theta) * speed,
      vy: Math.sin(theta) * speed - rand(100, 320) * speedScale,
      spin: rand(-8, 8),
      angle: rand(0, Math.PI * 2),
      size: pickSize(sizeScale),
      color: colors[i % colors.length] ?? colors[0]!,
      life: rand(0.78, 1),
      twinkle: rand(4, 11),
    })
  }

  return particles
}

/** Classic 4-point AI / UI sparkle (elongated rays). */
const drawAiSparkle = (ctx: CanvasRenderingContext2D, outer: number) => {
  const inner = outer * 0.18
  let rot = -Math.PI / 2
  const step = Math.PI / 4

  ctx.beginPath()
  ctx.moveTo(Math.cos(rot) * outer, Math.sin(rot) * outer)
  for (let i = 0; i < 8; i += 1) {
    rot += step
    const radius = i % 2 === 0 ? inner : outer
    ctx.lineTo(Math.cos(rot) * radius, Math.sin(rot) * radius)
  }
  ctx.closePath()
  ctx.fill()
}

export function resolveGlitterColors(from: HTMLElement | null): string[] {
  if (!from) return DEFAULT_COLORS
  const primary = getComputedStyle(from).getPropertyValue('--primary').trim()
  if (!primary) return DEFAULT_COLORS
  return [primary, '#ffffff', '#ffe29a', primary, '#fff6d6', '#ffffff']
}

export function playPoseGlitter(
  canvas: HTMLCanvasElement,
  options: GlitterOptions = {}
): () => void {
  const duration = options.duration ?? 1.15
  const count = options.count ?? 56
  const colors = options.colors?.length ? options.colors : DEFAULT_COLORS
  const sizeScale = options.sizeScale ?? 1
  const speedScale = options.speedScale ?? 1

  const rect = canvas.getBoundingClientRect()
  const cssW = Math.max(2, Math.round(rect.width))
  const cssH = Math.max(2, Math.round(rect.height))
  const ratio = Math.min(
    2,
    (typeof globalThis !== 'undefined' && 'devicePixelRatio' in globalThis
      ? Number((globalThis as { devicePixelRatio?: number }).devicePixelRatio)
      : 1) || 1
  )

  canvas.width = Math.round(cssW * ratio)
  canvas.height = Math.round(cssH * ratio)
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => undefined

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.clearRect(0, 0, cssW, cssH)

  const particles = spawn(cssW, cssH, count, colors, sizeScale, speedScale)
  const started = performance.now()
  let frame = 0
  let cancelled = false

  const tick = (now: number) => {
    if (cancelled) return
    const t = Math.min(1, (now - started) / (duration * 1000))
    const dt = 1 / 60
    const elapsed = (now - started) / 1000

    ctx.clearRect(0, 0, cssW, cssH)

    for (const p of particles) {
      p.vy += 380 * dt
      p.vx *= 0.994
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.angle += p.spin * dt

      const fade = Math.max(0, p.life - t) / p.life
      if (fade <= 0.01) continue

      const twinkle = 0.72 + 0.28 * Math.sin(elapsed * p.twinkle + p.size)
      const alpha = fade * twinkle

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.globalAlpha = alpha
      ctx.fillStyle = p.color
      ctx.shadowColor = p.color
      ctx.shadowBlur = p.size * 0.85
      drawAiSparkle(ctx, p.size)
      // Tiny bright core for the AI sparkle look.
      ctx.shadowBlur = 0
      ctx.globalAlpha = alpha * 0.95
      ctx.fillStyle = '#ffffff'
      drawAiSparkle(ctx, p.size * 0.28)
      ctx.restore()
    }

    if (t < 1) {
      frame = requestAnimationFrame(tick)
      return
    }
    ctx.clearRect(0, 0, cssW, cssH)
  }

  frame = requestAnimationFrame(tick)

  return () => {
    cancelled = true
    cancelAnimationFrame(frame)
    ctx.clearRect(0, 0, cssW, cssH)
  }
}
