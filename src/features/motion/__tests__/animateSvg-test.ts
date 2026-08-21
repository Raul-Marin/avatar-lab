import {
  extractSvgInner,
  parseSvgViewBox,
  recipeFileName,
  wrapAnimatedSvg,
} from '@/features/motion/animateSvg'

const source = `<svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="5" cy="4" r="3" fill="#FEC526"/>
</svg>`

const base = { durationMs: 900, size: 32, ease: 'easeInOut' as const }

describe('animated SVG wrap', () => {
  it('reads the source viewBox and inner markup', () => {
    expect(parseSvgViewBox(source)).toEqual({ minX: 0, minY: 0, width: 10, height: 8 })
    expect(extractSvgInner(source)).toContain('circle cx="5"')
  })

  it('keeps the original drawing and adds a looping SMIL motion', () => {
    const svg = wrapAnimatedSvg(source, { motion: 'spin', ...base })
    expect(svg).toContain('width="32"')
    expect(svg).toContain('height="32"')
    expect(svg).toContain('circle cx="5"')
    expect(svg).toContain('type="rotate"')
    expect(svg).toContain('dur="0.9s"')
    expect(svg).toContain('repeatCount="indefinite"')
  })

  it('adds opacity motion for fade', () => {
    const svg = wrapAnimatedSvg(source, { motion: 'fade', durationMs: 600, size: 96, ease: 'linear' })
    expect(svg).toContain('attributeName="opacity"')
    expect(svg).toContain('values="1;0.22;1"')
  })

  it('adds a scale flip for the flip recipe', () => {
    const svg = wrapAnimatedSvg(source, { motion: 'flip', ...base })
    expect(svg).toContain('type="scale"')
    expect(svg).toContain('values="1 1;-1 1;1 1"')
  })

  it('writes acceleration curves into SMIL when ease is not linear', () => {
    const svg = wrapAnimatedSvg(source, { motion: 'pulse', durationMs: 900, size: 64, ease: 'snappy' })
    expect(svg).toContain('calcMode="spline"')
    expect(svg).toContain('keySplines="0.2 0.85 0.25 1')
  })

  it('names downloads from pose, motion and size', () => {
    expect(recipeFileName('coni', '08', 'bounce', 24)).toBe('coni-08-bounce-24.svg')
  })
})
