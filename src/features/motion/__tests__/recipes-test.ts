import { applyMode, clampSizeForMode, isCoreMotion, parseRecipe } from '@/features/motion/recipes'

const defaults = {
  mode: 'pose',
  motion: 'bounce',
  durationMs: 900,
  size: 160,
  ease: 'easeInOut',
} as const

describe('lab recipes', () => {
  it('fills missing recipe fields with the pose defaults', () => {
    expect(parseRecipe(null)).toEqual(defaults)
  })

  it('keeps a valid loader recipe', () => {
    expect(
      parseRecipe({
        mode: 'loader',
        motion: 'spin',
        durationMs: 600,
        size: 192,
        ease: 'snappy',
      })
    ).toEqual({
      mode: 'loader',
      motion: 'spin',
      durationMs: 600,
      size: 192,
      ease: 'snappy',
    })
  })

  it('keeps an advanced motion and ease curve', () => {
    expect(isCoreMotion('bounce')).toBe(true)
    expect(isCoreMotion('orbit')).toBe(false)
    expect(
      parseRecipe({ mode: 'loader', motion: 'orbit', durationMs: 1400, size: 160, ease: 'spring' })
    ).toMatchObject({ motion: 'orbit', ease: 'spring' })
  })

  it('snaps icon sizes onto the icon scale', () => {
    expect(clampSizeForMode('icon', 160)).toBe(32)
    expect(clampSizeForMode('icon', 24)).toBe(24)
    expect(
      applyMode(
        { mode: 'loader', motion: 'hop', durationMs: 1400, size: 256, ease: 'easeInOut' },
        'icon'
      )
    ).toEqual({
      mode: 'icon',
      motion: 'hop',
      durationMs: 1400,
      size: 32,
      ease: 'easeInOut',
    })
  })

  it('ignores unknown modes, motions and durations', () => {
    expect(parseRecipe({ mode: 'explode', motion: 'zoom-boom', durationMs: 12, size: 24 })).toEqual(
      defaults
    )
  })
})
