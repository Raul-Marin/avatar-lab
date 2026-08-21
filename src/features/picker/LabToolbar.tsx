import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

import {
  coreMotions,
  durationLabels,
  durationPresets,
  isCoreMotion,
  labModeCopy,
  labModes,
  motionLabels,
  sizesForMode,
  type DurationPreset,
  type LabMode,
  type MotionKind,
} from '@/features/motion/recipes'

type ModeSwitchProps = {
  mode: LabMode
  onMode: (mode: LabMode) => void
}

type LabToolbarProps = {
  mode: LabMode
  motion: MotionKind
  durationMs: DurationPreset
  size: number
  advancedOpen: boolean
  onMotion: (motion: MotionKind) => void
  onDuration: (durationMs: DurationPreset) => void
  onSize: (size: number) => void
  onOpenAdvanced: () => void
}

export function ModeSwitch({ mode, onMode }: ModeSwitchProps) {
  return (
    <div className="mode-switch">
      {labModes.map(item => (
        <button
          key={item}
          type="button"
          className="mode-chip"
          aria-pressed={item === mode}
          title={labModeCopy[item].hint}
          onClick={() => onMode(item)}
        >
          {labModeCopy[item].label}
        </button>
      ))}
    </div>
  )
}

export function LabToolbar({
  mode,
  motion,
  durationMs,
  size,
  advancedOpen,
  onMotion,
  onDuration,
  onSize,
  onOpenAdvanced,
}: LabToolbarProps) {
  const coreSelected = isCoreMotion(motion)
  const idle = mode === 'pose'

  return (
    <div className={idle ? 'lab-toolbar is-hidden' : 'lab-toolbar'} aria-hidden={idle}>
      <HoverMenu label="Motion" value={coreSelected ? motionLabels[motion] : '—'}>
        {coreMotions.map(item => (
          <button
            key={item}
            type="button"
            className="lab-chip"
            aria-pressed={item === motion}
            tabIndex={idle ? -1 : 0}
            onClick={() => onMotion(item)}
          >
            {motionLabels[item]}
          </button>
        ))}
      </HoverMenu>
      <HoverMenu label="Speed" value={durationLabels[durationMs]}>
        {durationPresets.map(item => (
          <button
            key={item}
            type="button"
            className="lab-chip"
            aria-pressed={item === durationMs}
            tabIndex={idle ? -1 : 0}
            onClick={() => onDuration(item)}
          >
            {durationLabels[item]}
          </button>
        ))}
      </HoverMenu>
      <HoverMenu label="Size" value={`${size}`}>
        {sizesForMode(mode === 'pose' ? 'loader' : mode).map(item => (
          <button
            key={item}
            type="button"
            className="lab-chip"
            aria-pressed={item === size}
            tabIndex={idle ? -1 : 0}
            onClick={() => onSize(item)}
          >
            {item}
          </button>
        ))}
      </HoverMenu>
      <div className="lab-more">
        <button
          type="button"
          className="lab-more-btn"
          aria-label="Open advanced panel"
          aria-expanded={advancedOpen}
          aria-pressed={!coreSelected || advancedOpen}
          title={coreSelected ? 'Advanced' : motionLabels[motion]}
          tabIndex={idle ? -1 : 0}
          onClick={onOpenAdvanced}
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}

function HoverMenu({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children: ReactNode
}) {
  return (
    <div className="lab-pop">
      <p className="lab-pop-label">
        {label}
        <strong>{value}</strong>
      </p>
      <div className="lab-pop-panel" role="group" aria-label={label}>
        {children}
      </div>
    </div>
  )
}
