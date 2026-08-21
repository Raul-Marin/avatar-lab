import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { playPoseGlitter, resolveGlitterColors } from '@/features/picker/poseGlitter'

describe('pose glitter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    let now = 0
    vi.spyOn(performance, 'now').mockImplementation(() => now)
    vi.stubGlobal(
      'requestAnimationFrame',
      (cb: FrameRequestCallback) =>
        setTimeout(() => {
          now += 32
          cb(now)
        }, 16) as unknown as number
    )
    vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
    vi.stubGlobal('devicePixelRatio', 1)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('draws then clears the canvas', async () => {
    const clearRect = vi.fn()
    const canvas = {
      width: 0,
      height: 0,
      getBoundingClientRect: () => ({
        width: 200,
        height: 200,
        top: 0,
        left: 0,
        right: 200,
        bottom: 200,
        x: 0,
        y: 0,
        toJSON: () => undefined,
      }),
      getContext: () => ({
        setTransform: vi.fn(),
        clearRect,
        save: vi.fn(),
        restore: vi.fn(),
        translate: vi.fn(),
        rotate: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        closePath: vi.fn(),
        fill: vi.fn(),
        fillRect: vi.fn(),
      }),
    } as unknown as HTMLCanvasElement

    playPoseGlitter(canvas, { duration: 0.2, count: 12, colors: ['#fec526'] })
    await vi.advanceTimersByTimeAsync(500)
    expect(clearRect.mock.calls.length).toBeGreaterThan(2)
  })

  it('resolveGlitterColors falls back without an element', () => {
    expect(resolveGlitterColors(null).length).toBeGreaterThan(0)
  })
})
