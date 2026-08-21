import { X } from 'lucide-react'

import {
  advancedMotions,
  durationLabels,
  durationPresets,
  easeKinds,
  easeLabels,
  motionLabels,
  type DurationPreset,
  type EaseKind,
  type MotionKind,
} from '@/features/motion/recipes'

type AdvancedDrawerProps = {
  open: boolean
  motion: MotionKind
  ease: EaseKind
  durationMs: DurationPreset
  onClose: () => void
  onMotion: (motion: MotionKind) => void
  onEase: (ease: EaseKind) => void
  onDuration: (durationMs: DurationPreset) => void
}

export function AdvancedDrawer({
  open,
  motion,
  ease,
  durationMs,
  onClose,
  onMotion,
  onEase,
  onDuration,
}: AdvancedDrawerProps) {
  return (
    <>
      <button
        type="button"
        className={open ? 'lab-drawer-backdrop is-open' : 'lab-drawer-backdrop'}
        aria-label="Close advanced panel"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside
        className={open ? 'lab-drawer is-open' : 'lab-drawer'}
        aria-hidden={!open}
        aria-label="Advanced motion panel"
      >
        <header className="lab-drawer-head">
          <div>
            <p>Advanced</p>
            <strong>Motion studio</strong>
          </div>
          <button type="button" className="lab-drawer-close" aria-label="Close" onClick={onClose}>
            <X size={18} strokeWidth={2.25} />
          </button>
        </header>

        <div className="lab-drawer-body">
          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Extra motions</p>
            <div className="lab-drawer-grid">
              {advancedMotions.map(item => (
                <button
                  key={item}
                  type="button"
                  className="lab-chip"
                  aria-pressed={item === motion}
                  tabIndex={open ? 0 : -1}
                  onClick={() => onMotion(item)}
                >
                  {motionLabels[item]}
                </button>
              ))}
            </div>
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Acceleration</p>
            <div className="lab-drawer-grid is-ease">
              {easeKinds.map(item => (
                <button
                  key={item}
                  type="button"
                  className="lab-chip"
                  aria-pressed={item === ease}
                  tabIndex={open ? 0 : -1}
                  onClick={() => onEase(item)}
                >
                  {easeLabels[item]}
                </button>
              ))}
            </div>
          </section>

          <section className="lab-drawer-section">
            <p className="lab-drawer-label">Speed</p>
            <div className="lab-drawer-row">
              {durationPresets.map(item => (
                <button
                  key={item}
                  type="button"
                  className="lab-chip"
                  aria-pressed={item === durationMs}
                  tabIndex={open ? 0 : -1}
                  onClick={() => onDuration(item)}
                >
                  {durationLabels[item]}
                </button>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </>
  )
}
