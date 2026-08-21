import { Check, ChevronLeft, ChevronRight, Code2, Copy, Download } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { Button } from '@/components/ui/button'
import {
  avatars,
  cyclePoseId,
  getAvatar,
  getPose,
  poseAssetPath,
  poseFileName,
  poses,
  type AvatarId,
  type PoseId,
} from '@/features/catalog/avatars'
import { downloadTextFile, fetchText } from '@/features/catalog/download'
import {
  AVATAR_SELECTION_STORAGE_KEY,
  readStoredSelection,
  serializeSelection,
} from '@/features/catalog/selection'
import { recipeFileName, wrapAnimatedSvg } from '@/features/motion/animateSvg'
import {
  applyMode,
  labModeCopy,
  motionLabels,
  type DurationPreset,
  type EaseKind,
  type LabMode,
  type MotionKind,
} from '@/features/motion/recipes'
import { AdvancedDrawer } from '@/features/picker/AdvancedDrawer'
import { EmbedGuide } from '@/features/picker/EmbedGuide'
import { SkyBackdrop } from '@/features/picker/SkyBackdrop'
import { LabStage } from '@/features/picker/LabStage'
import { LabToolbar, ModeSwitch } from '@/features/picker/LabToolbar'

export function PickerApp() {
  const [selection, setSelection] = useState(readStoredSelection)
  const [copied, setCopied] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [embedOpen, setEmbedOpen] = useState(false)
  const poseSoundRef = useRef<HTMLAudioElement | null>(null)
  const skipPoseSoundRef = useRef(true)
  const poseTrayRef = useRef<HTMLDivElement>(null)
  const avatar = getAvatar(selection.avatarId)
  const pose = getPose(selection.poseId)
  const src = poseAssetPath(avatar, pose)
  const copy = labModeCopy[selection.mode]
  const exportName =
    selection.mode === 'pose'
      ? poseFileName(avatar, pose)
      : recipeFileName(avatar.prefix, pose.id, selection.motion, selection.size)

  useEffect(() => {
    const audio = new Audio('/audio/magic-spell.mp3')
    audio.preload = 'auto'
    audio.volume = 0.55
    poseSoundRef.current = audio
    return () => {
      audio.pause()
      poseSoundRef.current = null
    }
  }, [])

  useEffect(() => {
    if (skipPoseSoundRef.current) {
      skipPoseSoundRef.current = false
      return
    }
    const audio = poseSoundRef.current
    if (!audio) return
    audio.currentTime = 0
    void audio.play().catch(() => {
      // Browsers may block sound until a gesture; ignore.
    })
  }, [src])

  useEffect(() => {
    try {
      window.localStorage.setItem(AVATAR_SELECTION_STORAGE_KEY, serializeSelection(selection))
    } catch {
      // Selection still works for the current session.
    }
  }, [selection])

  useEffect(() => {
    document.documentElement.dataset.avatar = avatar.id
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', avatar.id === 'coni' ? '#fde4e8' : '#fff3b8')
  }, [avatar.id])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setSelection(current => ({ ...current, poseId: cyclePoseId(current.poseId, 1) }))
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setSelection(current => ({ ...current, poseId: cyclePoseId(current.poseId, -1) }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const tray = poseTrayRef.current
    const cell = tray?.querySelector('.pose-cell[aria-pressed="true"]')
    if (!(tray instanceof HTMLElement) || !(cell instanceof HTMLElement)) return
    tray.scrollTo({
      left: cell.offsetLeft - tray.clientWidth / 2 + cell.offsetWidth / 2,
      behavior: 'smooth',
    })
  }, [pose.id])

  useEffect(() => {
    const tray = poseTrayRef.current
    if (!tray) return

    let wheelAcc = 0
    const threshold = 40

    const onWheel = (event: WheelEvent) => {
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (delta === 0) return

      event.preventDefault()
      wheelAcc += delta
      if (Math.abs(wheelAcc) < threshold) return

      const step: 1 | -1 = wheelAcc > 0 ? 1 : -1
      wheelAcc = 0
      setSelection(current => ({ ...current, poseId: cyclePoseId(current.poseId, step) }))
    }

    tray.addEventListener('wheel', onWheel, { passive: false })
    return () => tray.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    if (selection.mode === 'pose') {
      setAdvancedOpen(false)
      setEmbedOpen(false)
    }
  }, [selection.mode])

  useEffect(() => {
    if (!advancedOpen && !embedOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAdvancedOpen(false)
        setEmbedOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [advancedOpen, embedOpen])

  const chooseAvatar = (avatarId: AvatarId) => setSelection(current => ({ ...current, avatarId }))
  const choosePose = (poseId: PoseId) => setSelection(current => ({ ...current, poseId }))
  const chooseMode = (mode: LabMode) =>
    setSelection(current => ({ ...current, ...applyMode(current, mode) }))
  const chooseMotion = (motion: MotionKind) => setSelection(current => ({ ...current, motion }))
  const chooseDuration = (durationMs: DurationPreset) =>
    setSelection(current => ({ ...current, durationMs }))
  const chooseEase = (ease: EaseKind) => setSelection(current => ({ ...current, ease }))
  const chooseSize = (size: number) => setSelection(current => ({ ...current, size }))
  const stepPose = (step: 1 | -1) =>
    setSelection(current => ({ ...current, poseId: cyclePoseId(current.poseId, step) }))

  const exportSource = async () => {
    const source = await fetchText(src)
    if (selection.mode === 'pose') return source
    return wrapAnimatedSvg(source, selection)
  }

  const downloadSvg = async () => {
    downloadTextFile(await exportSource(), exportName, 'image/svg+xml;charset=utf-8')
  }

  const copySvg = async () => {
    await navigator.clipboard.writeText(await exportSource())
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="picker-shell" data-avatar={avatar.id}>
      <SkyBackdrop />

      <header className="play-top">
        <p className="play-brand">
          Avatar Lab
          <span>by Shift+R</span>
        </p>
        <ModeSwitch mode={selection.mode} onMode={chooseMode} />
        <div className="character-switch">
          {avatars.map(item => (
            <button
              className="character-tile"
              key={item.id}
              type="button"
              aria-pressed={item.id === avatar.id}
              onClick={() => chooseAvatar(item.id)}
            >
              <img src={poseAssetPath(item, getPose('01'))} alt="" />
              <strong>{item.name}</strong>
            </button>
          ))}
        </div>
      </header>

      <LabToolbar
        mode={selection.mode}
        motion={selection.motion}
        durationMs={selection.durationMs}
        size={selection.size}
        advancedOpen={advancedOpen}
        onMotion={chooseMotion}
        onDuration={chooseDuration}
        onSize={chooseSize}
        onOpenAdvanced={() => {
          setEmbedOpen(false)
          setAdvancedOpen(true)
        }}
      />

      <AdvancedDrawer
        open={advancedOpen}
        motion={selection.motion}
        ease={selection.ease}
        durationMs={selection.durationMs}
        onClose={() => setAdvancedOpen(false)}
        onMotion={chooseMotion}
        onEase={chooseEase}
        onDuration={chooseDuration}
      />

      <EmbedGuide
        open={embedOpen}
        fileName={exportName}
        size={selection.size}
        kind={selection.mode === 'icon' ? 'icon' : 'loader'}
        onClose={() => setEmbedOpen(false)}
      />

      <section className="picker-stage">
        <button
          className="pose-step"
          type="button"
          aria-label="Previous pose"
          onClick={() => stepPose(-1)}
        >
          <ChevronLeft />
        </button>

        <LabStage
          mode={selection.mode}
          motionKind={selection.motion}
          durationMs={selection.durationMs}
          size={selection.size}
          ease={selection.ease}
          src={src}
          alt={`${avatar.name}, ${pose.label}`}
        />

        <button
          className="pose-step"
          type="button"
          aria-label="Next pose"
          onClick={() => stepPose(1)}
        >
          <ChevronRight />
        </button>

        <div className="pose-banner">
          <strong>{pose.label}</strong>
          <span>
            {selection.mode === 'pose'
              ? `${pose.id} / ${poses.length}`
              : `${copy.label} · ${motionLabels[selection.motion]} · ${selection.size}px`}
          </span>
        </div>
      </section>

      <footer className="play-dock">
        <div className="pose-tray-wrap">
          <div className="pose-tray" ref={poseTrayRef}>
            {poses.map((item, index) => (
              <button
                className="pose-cell"
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-pressed={item.id === pose.id}
                style={{ '--sticker-tilt': `${index % 2 === 0 ? -3.4 : 2.8}deg` } as CSSProperties}
                onClick={() => choosePose(item.id)}
              >
                <img src={poseAssetPath(avatar, item)} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="picker-actions">
          <Button className="play-btn" size="lg" onClick={downloadSvg}>
            <Download />
            {copy.grab}
          </Button>
          <Button className="play-btn" size="lg" variant="secondary" onClick={copySvg}>
            {copied ? <Check /> : <Copy />}
            {copied ? 'Got it' : copy.copy}
          </Button>
          {selection.mode !== 'pose' ? (
            <Button
              className="play-btn"
              size="lg"
              variant="secondary"
              onClick={() => {
                setAdvancedOpen(false)
                setEmbedOpen(true)
              }}
            >
              <Code2 />
              Use on web
            </Button>
          ) : null}
        </div>
      </footer>
    </div>
  )
}
