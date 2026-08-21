export const poseIds = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
] as const

export type PoseId = (typeof poseIds)[number]
export type AvatarId = 'popi' | 'coni'

export type BrandAvatar = {
  id: AvatarId
  name: string
  folder: string
  prefix: string
  accent: string
}

export type Pose = {
  id: PoseId
  label: string
}

export const avatars: BrandAvatar[] = [
  {
    id: 'popi',
    name: 'Popi',
    folder: 'popi',
    prefix: 'popi',
    accent: '#FEC526',
  },
  {
    id: 'coni',
    name: 'Coni',
    folder: 'coni',
    prefix: 'coni',
    accent: '#F29FA8',
  },
]

export const poses: Pose[] = [
  { id: '01', label: 'Neutral' },
  { id: '02', label: 'Wave' },
  { id: '03', label: 'Laugh' },
  { id: '04', label: 'Thumbs up' },
  { id: '05', label: 'Love' },
  { id: '06', label: 'Jump' },
  { id: '07', label: 'Curious' },
  { id: '08', label: 'Angry' },
  { id: '09', label: 'Skip' },
  { id: '10', label: 'Thinking' },
  { id: '11', label: 'Relaxed' },
  { id: '12', label: 'Shy' },
  { id: '13', label: 'Joy' },
  { id: '14', label: 'Run' },
  { id: '15', label: 'Peek' },
  { id: '16', label: 'Hidden' },
  { id: '17', label: 'Peace' },
  { id: '18', label: 'Stars' },
  { id: '19', label: 'Sad' },
  { id: '20', label: 'Dance' },
]

export const defaultAvatarId: AvatarId = 'popi'
export const defaultPoseId: PoseId = '01'

export const isAvatarId = (value: string): value is AvatarId =>
  avatars.some(avatar => avatar.id === value)

export const isPoseId = (value: string): value is PoseId => poseIds.includes(value as PoseId)

export const getAvatar = (id: string): BrandAvatar =>
  avatars.find(avatar => avatar.id === id) ?? avatars[0]

export const getPose = (id: string): Pose => poses.find(pose => pose.id === id) ?? poses[0]

export const cyclePoseId = (id: PoseId, step: 1 | -1): PoseId => {
  const index = poseIds.indexOf(id)
  return poseIds[(index + step + poseIds.length) % poseIds.length]
}

export const poseAssetPath = (avatar: BrandAvatar, pose: Pose) =>
  `./brand/${avatar.folder}/${avatar.prefix}${pose.id}.svg`

export const poseFileName = (avatar: BrandAvatar, pose: Pose) => `${avatar.prefix}-${pose.id}.svg`
