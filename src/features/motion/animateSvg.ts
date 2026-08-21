import { easeSplines, type EaseKind, type MotionKind } from './recipes'

export type SvgViewBox = {
  minX: number
  minY: number
  width: number
  height: number
}

export type AnimatedSvgRecipe = {
  motion: MotionKind
  durationMs: number
  size: number
  ease: EaseKind
}

const svgOpenPattern = /<svg\b([^>]*)>/i

export const parseSvgViewBox = (source: string): SvgViewBox => {
  const open = source.match(svgOpenPattern)
  if (!open) throw new Error('SVG root is missing')
  const attrs = open[1]
  const viewBox = attrs.match(/viewBox\s*=\s*["']([^"']+)["']/i)
  if (viewBox) {
    const parts = viewBox[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number)
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      return { minX: parts[0], minY: parts[1], width: parts[2], height: parts[3] }
    }
  }
  const width = Number(attrs.match(/\bwidth\s*=\s*["']([\d.]+)/i)?.[1])
  const height = Number(attrs.match(/\bheight\s*=\s*["']([\d.]+)/i)?.[1])
  if (Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0) {
    return { minX: 0, minY: 0, width, height }
  }
  throw new Error('SVG viewBox is missing')
}

export const extractSvgInner = (source: string) => {
  const open = source.match(svgOpenPattern)
  if (!open || open.index === undefined) throw new Error('SVG root is missing')
  const close = source.toLowerCase().lastIndexOf('</svg>')
  if (close === -1) throw new Error('SVG root is missing')
  return source.slice(open.index + open[0].length, close).trim()
}

const durationAttr = (durationMs: number) => `${durationMs / 1000}s`

const splineTiming = (motion: string, ease: EaseKind) => {
  const spline = easeSplines[ease]
  if (!spline) return ''
  const values = motion.match(/values="([^"]+)"/)?.[1]
  const steps = values ? values.split(';').length : 2
  const keyTimes = Array.from({ length: steps }, (_, index) =>
    steps === 1 ? '0' : (index / (steps - 1)).toFixed(4).replace(/\.?0+$/, '') || '0'
  ).join(';')
  const keySplines = Array.from({ length: Math.max(steps - 1, 1) }, () => spline).join('; ')
  return ` calcMode="spline" keyTimes="${keyTimes}" keySplines="${keySplines}"`
}

const transform = (type: string, motion: string, duration: string, ease: EaseKind) =>
  `<animateTransform attributeName="transform" type="${type}" ${motion}${splineTiming(motion, ease)} dur="${duration}" repeatCount="indefinite" />`

const opacity = (values: string, duration: string, ease: EaseKind) =>
  `<animate attributeName="opacity" values="${values}"${splineTiming(`values="${values}"`, ease)} dur="${duration}" repeatCount="indefinite" />`

const wrapMotion = (
  inner: string,
  motion: MotionKind,
  duration: string,
  box: SvgViewBox,
  ease: EaseKind
) => {
  const cx = box.minX + box.width / 2
  const cy = box.minY + box.height / 2
  const lift = Math.round(box.height * 0.1)
  const bigLift = Math.round(box.height * 0.18)
  const sway = Math.round(box.width * 0.08)
  const nudge = Math.max(2, Math.round(box.width * 0.04))
  const centered = `<g transform="translate(${-cx} ${-cy})">${inner}</g>`
  const around = (extra: string) => `<g transform="translate(${cx} ${cy})">${extra}${centered}</g>`
  const aroundTop = (extra: string) =>
    `<g transform="translate(${cx} ${box.minY})">${extra}<g transform="translate(${-cx} ${-box.minY})">${inner}</g></g>`
  const over = (extra: string) => `<g>${extra}${inner}</g>`
  const tx = (type: string, motionAttr: string) => transform(type, motionAttr, duration, ease)

  switch (motion) {
    case 'spin':
      return around(tx('rotate', 'from="0" to="360"'))
    case 'rewind':
      return around(tx('rotate', 'from="360" to="0"'))
    case 'wobble':
      return around(tx('rotate', 'values="-12;12;-12"'))
    case 'rock':
      return around(tx('rotate', 'values="-22;22;-22"'))
    case 'tilt':
      return around(tx('rotate', 'values="0;16;12;0"'))
    case 'nod':
      return around(tx('rotate', 'values="-10;9;-10"'))
    case 'flutter':
      return around(tx('rotate', 'values="-7;7;-5;6;-7"'))
    case 'swing':
      return aroundTop(tx('rotate', 'values="-18;18;-18"'))
    case 'pulse':
      return around(tx('scale', 'values="1;1.08;1"'))
    case 'breathe':
      return around(tx('scale', 'values="1;1.045;1"'))
    case 'zoom':
      return around(tx('scale', 'values="0.78;1.16;0.78"'))
    case 'pop':
      return around(tx('scale', 'values="0.82;1.14;1;1"'))
    case 'flip':
      return around(tx('scale', 'values="1 1;-1 1;1 1"'))
    case 'blink':
      return around(tx('scale', 'values="1 1;1 0.12;1 1"'))
    case 'jiggle':
      return around(tx('scale', 'values="1 1;1.12 0.86;0.9 1.12;1 1"'))
    case 'squash':
      return around(tx('scale', 'values="1 1;1.16 0.74;1 1"'))
    case 'skew':
      return around(tx('skewX', 'values="-12;12;-12"'))
    case 'bounce':
      return over(tx('translate', `values="0 0; 0 ${-lift}; 0 0"`))
    case 'float':
      return over(tx('translate', `values="0 0; 0 ${-Math.round(lift * 0.55)}; 0 0"`))
    case 'sway':
      return over(tx('translate', `values="${-sway} 0; ${sway} 0; ${-sway} 0"`))
    case 'shake':
      return over(
        tx('translate', `values="${-nudge} 0; ${nudge} 0; ${-nudge} 0; ${nudge} 0; ${-nudge} 0"`)
      )
    case 'drift':
      return over(
        tx(
          'translate',
          `values="${-sway} ${-Math.round(lift * 0.3)}; ${sway} ${Math.round(lift * 0.3)}; ${-sway} ${-Math.round(lift * 0.3)}"`
        )
      )
    case 'peek':
      return over(tx('translate', `values="${-sway * 2} 0; 0 0; 0 0; ${-sway * 2} 0"`))
    case 'rise':
      return over(
        tx(
          'translate',
          `values="0 ${Math.round(lift * 0.2)}; 0 ${-lift}; 0 ${Math.round(lift * 0.2)}"`
        )
      )
    case 'jitter':
      return over(
        tx('translate', `values="0 0; ${nudge} ${-nudge}; ${-nudge} 0; ${nudge} ${nudge}; 0 0"`)
      )
    case 'orbit':
      return over(
        tx('translate', `values="0 ${-lift}; ${lift} 0; 0 ${lift}; ${-lift} 0; 0 ${-lift}"`)
      )
    case 'hop':
      return `<g>${tx('translate', `values="0 0; 0 ${-lift}; 0 0"`)}${around(tx('rotate', 'values="-8;8;-8"'))}</g>`
    case 'leap':
      return `<g>${tx('translate', `values="0 0; 0 ${-bigLift}; 0 0"`)}${around(tx('rotate', 'values="-12;12;-12"'))}</g>`
    case 'wiggle':
      return `<g>${tx('translate', `values="${-nudge} 0; ${nudge} 0; ${-nudge} 0"`)}${around(tx('rotate', 'values="-8;8;-8"'))}</g>`
    case 'roll':
      return `<g>${tx('translate', `values="${-sway} 0; ${sway} 0; ${-sway} 0"`)}${around(tx('rotate', 'from="0" to="360"'))}</g>`
    case 'drop':
      return `<g>${tx('translate', `values="0 ${-bigLift}; 0 0; 0 0"`)}${around(tx('scale', 'values="1 1;1 0.82;1 1"'))}</g>`
    case 'twirl':
      return around(`${tx('rotate', 'from="0" to="360"')}${tx('scale', 'values="1;1.1;1"')}`)
    case 'fade':
      return over(opacity('1;0.22;1', duration, ease))
    case 'throb':
      return around(`${opacity('1;0.62;1', duration, ease)}${tx('scale', 'values="1;1.1;1"')}`)
  }
}

export const wrapAnimatedSvg = (source: string, recipe: AnimatedSvgRecipe) => {
  const box = parseSvgViewBox(source)
  const inner = extractSvgInner(source)
  const pad = Math.max(box.width, box.height) * 0.18
  const viewBox = `${box.minX - pad} ${box.minY - pad} ${box.width + pad * 2} ${box.height + pad * 2}`
  const motion = wrapMotion(
    inner,
    recipe.motion,
    durationAttr(recipe.durationMs),
    box,
    recipe.ease
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${recipe.size}" height="${recipe.size}" viewBox="${viewBox}" fill="none">${motion}</svg>\n`
}

export const recipeFileName = (prefix: string, poseId: string, motion: MotionKind, size: number) =>
  `${prefix}-${poseId}-${motion}-${size}.svg`
