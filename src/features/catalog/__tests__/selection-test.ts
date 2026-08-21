import {
  parseAvatarSelection,
  readStoredSelection,
  serializeSelection,
} from '@/features/catalog/selection'

const poseDefaults = {
  mode: 'pose',
  motion: 'bounce',
  durationMs: 900,
  size: 160,
  ease: 'easeInOut',
} as const

describe('avatar picker selection', () => {
  it('falls back to Popi in the first pose', () => {
    expect(parseAvatarSelection(null)).toEqual({
      avatarId: 'popi',
      poseId: '01',
      ...poseDefaults,
    })
    expect(parseAvatarSelection({ avatarId: 'ghost', poseId: '99' })).toEqual({
      avatarId: 'popi',
      poseId: '01',
      ...poseDefaults,
    })
  })

  it('keeps a valid stored pair and recipe', () => {
    const stored = {
      avatarId: 'coni',
      poseId: '14',
      mode: 'icon',
      motion: 'spin',
      durationMs: 600,
      size: 24,
      ease: 'soft',
    } as const
    expect(parseAvatarSelection(stored)).toEqual(stored)
    expect(JSON.parse(serializeSelection(stored))).toEqual(stored)
  })

  it('reads JSON from storage and ignores broken payloads', () => {
    expect(
      readStoredSelection({ getItem: () => JSON.stringify({ avatarId: 'coni', poseId: '03' }) })
    ).toEqual({
      avatarId: 'coni',
      poseId: '03',
      ...poseDefaults,
    })
    expect(readStoredSelection({ getItem: () => '{oops' })).toEqual({
      avatarId: 'popi',
      poseId: '01',
      ...poseDefaults,
    })
  })
})
