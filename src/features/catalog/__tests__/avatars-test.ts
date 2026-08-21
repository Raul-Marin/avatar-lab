import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

import {
  avatars,
  cyclePoseId,
  getAvatar,
  getPose,
  poseAssetPath,
  poseFileName,
  poses,
} from '@/features/catalog/avatars'

describe('brand avatar catalog', () => {
  it('ships two characters with twenty poses each', () => {
    expect(avatars.map(avatar => avatar.id)).toEqual(['popi', 'coni'])
    expect(poses).toHaveLength(20)
    expect(getAvatar('missing').id).toBe('popi')
    expect(getPose('99').id).toBe('01')
  })

  it('points every pose at an existing SVG asset', () => {
    avatars.forEach(avatar => {
      poses.forEach(pose => {
        const relative = poseAssetPath(avatar, pose).replace(/^\.\//, '')
        expect(existsSync(resolve('public', relative))).toBe(true)
      })
    })
  })

  it('names downloads from the character and pose', () => {
    expect(poseFileName(getAvatar('coni'), getPose('08'))).toBe('coni-08.svg')
  })

  it('loops pose ids when stepping through the tray', () => {
    expect(cyclePoseId('01', -1)).toBe('20')
    expect(cyclePoseId('20', 1)).toBe('01')
    expect(cyclePoseId('13', 1)).toBe('14')
  })
})
