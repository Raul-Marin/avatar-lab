export const labModes = ['pose', 'loader', 'icon'] as const
export type LabMode = (typeof labModes)[number]

export const coreMotions = ['bounce', 'spin', 'wobble', 'pulse', 'hop', 'sway'] as const
export const advancedMotions = [
  'float',
  'shake',
  'tilt',
  'flip',
  'rock',
  'swing',
  'jiggle',
  'fade',
  'blink',
  'pop',
  'zoom',
  'drift',
  'flutter',
  'roll',
  'drop',
  'peek',
  'throb',
  'jitter',
  'leap',
  'rewind',
  'nod',
  'wiggle',
  'rise',
  'squash',
  'twirl',
  'skew',
  'breathe',
  'orbit',
] as const
export const motionKinds = [...coreMotions, ...advancedMotions] as const
export type CoreMotion = (typeof coreMotions)[number]
export type AdvancedMotion = (typeof advancedMotions)[number]
export type MotionKind = (typeof motionKinds)[number]

export const loaderSizes = [96, 128, 160, 192, 256] as const
export const iconSizes = [16, 20, 24, 32, 40, 48] as const
export const durationPresets = [600, 900, 1400] as const
export type DurationPreset = (typeof durationPresets)[number]

export const easeKinds = [
  'linear',
  'ease',
  'easeIn',
  'easeOut',
  'easeInOut',
  'snappy',
  'soft',
  'spring',
] as const
export type EaseKind = (typeof easeKinds)[number]

export type LabRecipe = {
  mode: LabMode
  motion: MotionKind
  durationMs: DurationPreset
  size: number
  ease: EaseKind
}

export const labModeCopy: Record<
  LabMode,
  { label: string; hint: string; grab: string; copy: string }
> = {
  pose: {
    label: 'Pose',
    hint: 'Still drawing',
    grab: 'Grab SVG',
    copy: 'Copy SVG',
  },
  loader: {
    label: 'Loader',
    hint: 'Full-screen wait',
    grab: 'Grab loader',
    copy: 'Copy loader',
  },
  icon: {
    label: 'Icon',
    hint: 'Tiny transition mark',
    grab: 'Grab icon',
    copy: 'Copy icon',
  },
}

export const motionLabels: Record<MotionKind, string> = {
  bounce: 'Bounce',
  spin: 'Spin',
  wobble: 'Wobble',
  pulse: 'Pulse',
  hop: 'Hop',
  sway: 'Sway',
  float: 'Float',
  shake: 'Shake',
  tilt: 'Tilt',
  flip: 'Flip',
  rock: 'Rock',
  swing: 'Swing',
  jiggle: 'Jiggle',
  fade: 'Fade',
  blink: 'Blink',
  pop: 'Pop',
  zoom: 'Zoom',
  drift: 'Drift',
  flutter: 'Flutter',
  roll: 'Roll',
  drop: 'Drop',
  peek: 'Peek',
  throb: 'Throb',
  jitter: 'Jitter',
  leap: 'Leap',
  rewind: 'Rewind',
  nod: 'Nod',
  wiggle: 'Wiggle',
  rise: 'Rise',
  squash: 'Squash',
  twirl: 'Twirl',
  skew: 'Skew',
  breathe: 'Breathe',
  orbit: 'Orbit',
}

export const durationLabels: Record<DurationPreset, string> = {
  600: 'Fast',
  900: 'Normal',
  1400: 'Slow',
}

export const easeLabels: Record<EaseKind, string> = {
  linear: 'Linear',
  ease: 'Ease',
  easeIn: 'Ease In',
  easeOut: 'Ease Out',
  easeInOut: 'Ease In Out',
  snappy: 'Snappy',
  soft: 'Soft',
  spring: 'Spring',
}

export const easeCss: Record<EaseKind, string> = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  snappy: 'cubic-bezier(0.2, 0.85, 0.25, 1)',
  soft: 'cubic-bezier(0.4, 0, 0.2, 1)',
  spring: 'cubic-bezier(0.34, 1.45, 0.64, 1)',
}

export const easeSplines: Record<EaseKind, string | null> = {
  linear: null,
  ease: '0.25 0.1 0.25 1',
  easeIn: '0.42 0 1 1',
  easeOut: '0 0 0.58 1',
  easeInOut: '0.42 0 0.58 1',
  snappy: '0.2 0.85 0.25 1',
  soft: '0.4 0 0.2 1',
  spring: '0.34 1.45 0.64 1',
}

export const defaultRecipe = (): LabRecipe => ({
  mode: 'pose',
  motion: 'bounce',
  durationMs: 900,
  size: 160,
  ease: 'easeInOut',
})

export const isLabMode = (value: string): value is LabMode =>
  (labModes as readonly string[]).includes(value)

export const isMotionKind = (value: string): value is MotionKind =>
  (motionKinds as readonly string[]).includes(value)

export const isCoreMotion = (value: string): value is CoreMotion =>
  (coreMotions as readonly string[]).includes(value)

export const isDurationPreset = (value: number): value is DurationPreset =>
  (durationPresets as readonly number[]).includes(value)

export const isEaseKind = (value: string): value is EaseKind =>
  (easeKinds as readonly string[]).includes(value)

export const sizesForMode = (mode: LabMode): readonly number[] =>
  mode === 'icon' ? iconSizes : loaderSizes

export const defaultSizeForMode = (mode: LabMode) => (mode === 'icon' ? 32 : 160)

export const clampSizeForMode = (mode: LabMode, size: number) => {
  if (mode === 'pose') return size
  const allowed = sizesForMode(mode)
  return allowed.includes(size) ? size : defaultSizeForMode(mode)
}

export const parseRecipe = (value: unknown): LabRecipe => {
  const fallback = defaultRecipe()
  if (!value || typeof value !== 'object') return fallback
  const candidate = value as Partial<LabRecipe>
  const mode =
    typeof candidate.mode === 'string' && isLabMode(candidate.mode) ? candidate.mode : fallback.mode
  const motion =
    typeof candidate.motion === 'string' && isMotionKind(candidate.motion)
      ? candidate.motion
      : fallback.motion
  const durationMs =
    typeof candidate.durationMs === 'number' && isDurationPreset(candidate.durationMs)
      ? candidate.durationMs
      : fallback.durationMs
  const ease =
    typeof candidate.ease === 'string' && isEaseKind(candidate.ease) ? candidate.ease : fallback.ease
  const requestedSize = typeof candidate.size === 'number' ? candidate.size : fallback.size
  return {
    mode,
    motion,
    durationMs,
    ease,
    size: clampSizeForMode(mode === 'pose' ? 'loader' : mode, requestedSize),
  }
}

export const applyMode = (recipe: LabRecipe, mode: LabMode): LabRecipe => ({
  ...recipe,
  mode,
  size: clampSizeForMode(mode, recipe.size),
})
