import {
  defaultAvatarId,
  defaultPoseId,
  isAvatarId,
  isPoseId,
  type AvatarId,
  type PoseId,
} from './avatars'
import { defaultRecipe, parseRecipe, type LabRecipe } from '@/features/motion/recipes'

export type AvatarSelection = {
  avatarId: AvatarId
  poseId: PoseId
} & LabRecipe

export const AVATAR_SELECTION_STORAGE_KEY = 'avatar-picker-selection'

export const defaultSelection = (): AvatarSelection => ({
  avatarId: defaultAvatarId,
  poseId: defaultPoseId,
  ...defaultRecipe(),
})

export const parseAvatarSelection = (value: unknown): AvatarSelection => {
  const fallback = defaultSelection()
  if (!value || typeof value !== 'object') return fallback
  const candidate = value as Partial<AvatarSelection>
  const recipe = parseRecipe(candidate)
  return {
    avatarId:
      typeof candidate.avatarId === 'string' && isAvatarId(candidate.avatarId)
        ? candidate.avatarId
        : fallback.avatarId,
    poseId:
      typeof candidate.poseId === 'string' && isPoseId(candidate.poseId)
        ? candidate.poseId
        : fallback.poseId,
    ...recipe,
  }
}

export const readStoredSelection = (storage?: Pick<Storage, 'getItem'>): AvatarSelection => {
  try {
    const raw = (storage ?? (typeof window === 'undefined' ? null : window.localStorage))?.getItem(
      AVATAR_SELECTION_STORAGE_KEY
    )
    if (!raw) return defaultSelection()
    return parseAvatarSelection(JSON.parse(raw))
  } catch {
    return defaultSelection()
  }
}

export const serializeSelection = (selection: AvatarSelection) => JSON.stringify(selection)
