import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { playPoseGlitter, resolveGlitterColors } from '@/features/picker/poseGlitter'

type PixelWaveOverlayProps = {
  /** Asset URL; when it changes, poses crossfade with a glitter burst. */
  contentKey: string
  children: (displayKey: string) => ReactNode
  className?: string
}

export const POSE_FADE_MS = 320

/**
 * Soft crossfade between pose assets + confetti-like star glitter.
 */
export function PixelWaveOverlay({ contentKey, children, className }: PixelWaveOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const glitterRef = useRef<HTMLCanvasElement>(null)
  const displayKeyRef = useRef(contentKey)
  const generationRef = useRef(0)
  const [fromKey, setFromKey] = useState(contentKey)
  const [toKey, setToKey] = useState<string | null>(null)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (contentKey === displayKeyRef.current) return

    const generation = ++generationRef.current
    let stopGlitter: () => void = () => undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      displayKeyRef.current = contentKey
      setFromKey(contentKey)
      setToKey(null)
      setFading(false)
      return
    }

    const glitterCanvas = glitterRef.current
    const compact = Boolean(className?.includes('is-actor'))
    if (glitterCanvas) {
      stopGlitter = playPoseGlitter(glitterCanvas, {
        duration: compact ? 1 : 1.15,
        count: compact ? 36 : 56,
        sizeScale: compact ? 0.42 : 1,
        speedScale: compact ? 0.72 : 1,
        colors: resolveGlitterColors(rootRef.current),
      })
    }

    setToKey(contentKey)
    const start = requestAnimationFrame(() => {
      if (generation !== generationRef.current) return
      setFading(true)
    })

    const done = setTimeout(() => {
      if (generation !== generationRef.current) return
      displayKeyRef.current = contentKey
      setFromKey(contentKey)
      setToKey(null)
      setFading(false)
    }, POSE_FADE_MS)

    return () => {
      cancelAnimationFrame(start)
      clearTimeout(done)
      stopGlitter()
    }
  }, [contentKey, className])

  const style = { '--pose-fade-ms': `${POSE_FADE_MS}ms` } as CSSProperties

  return (
    <div
      ref={rootRef}
      className={className ?? 'pixel-wave-stage'}
      data-fading={fading ? 'true' : 'false'}
      style={style}
    >
      <div className="pose-fade-layer is-from" aria-hidden={fading ? true : undefined}>
        {children(fromKey)}
      </div>
      {toKey ? (
        <div className="pose-fade-layer is-to" aria-hidden={fading ? undefined : true}>
          {children(toKey)}
        </div>
      ) : null}
      <canvas ref={glitterRef} className="pose-glitter-canvas" aria-hidden="true" />
    </div>
  )
}
