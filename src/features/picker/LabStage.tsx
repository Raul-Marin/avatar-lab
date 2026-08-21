import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'

import type { EaseKind, LabMode, MotionKind } from '@/features/motion/recipes'
import { easeCss } from '@/features/motion/recipes'
import { FieldGrass } from '@/features/picker/FieldGrass'
import { PixelWaveOverlay } from '@/features/picker/PixelWaveOverlay'

const modeFade = {
  duration: 0.85,
  ease: [0.16, 1, 0.3, 1] as const,
}

type LabStageProps = {
  mode: LabMode
  motionKind: MotionKind
  durationMs: number
  size: number
  ease: EaseKind
  src: string
  alt: string
}

export function LabStage({ mode, motionKind, durationMs, size, ease, src, alt }: LabStageProps) {
  const actorStyle = {
    '--lab-size': `${size}px`,
    '--lab-duration': `${durationMs / 1000}s`,
    '--lab-ease': easeCss[ease],
  } as CSSProperties

  return (
    <div className="picker-hero" data-mode={mode}>
      <FieldGrass />
      <AnimatePresence mode="wait" initial={false}>
        {mode === 'loader' ? (
          <motion.div
            className="lab-screen"
            key="loader"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -10 }}
            transition={modeFade}
          >
            <p className="lab-kicker">Loading</p>
            <LabActor src={src} alt={alt} motionKind={motionKind} style={actorStyle} />
          </motion.div>
        ) : null}
        {mode === 'icon' ? (
          <motion.div
            className="lab-icon-stage"
            key="icon"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -10 }}
            transition={modeFade}
          >
            <LabActor src={src} alt={alt} motionKind={motionKind} style={actorStyle} />
            <p className="lab-kicker">Loading</p>
          </motion.div>
        ) : null}
        {mode === 'pose' ? (
          <motion.div
            className="lab-pose-stage"
            key="pose"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.03, y: -10 }}
            transition={modeFade}
          >
            <PixelWaveOverlay contentKey={src} className="pixel-wave-stage is-pose">
              {displaySrc => (
                <div className="picker-figure">
                  <img src={displaySrc} alt={alt} />
                </div>
              )}
            </PixelWaveOverlay>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function LabActor({
  src,
  alt,
  motionKind,
  style,
}: {
  src: string
  alt: string
  motionKind: MotionKind
  style?: CSSProperties
}) {
  return (
    <div className="lab-spot" style={style}>
      <PixelWaveOverlay contentKey={src} className="pixel-wave-stage is-actor">
        {displaySrc => (
          <div className="lab-actor" data-motion={motionKind}>
            <img src={displaySrc} alt={alt} />
          </div>
        )}
      </PixelWaveOverlay>
    </div>
  )
}
