export const POSITIONS = ['front-end', 'back-end', 'full-stack'] as const

export type Position = typeof POSITIONS[number]

export const POSITION_LABELS: Record<Position, string> = {
  'front-end': 'Front-end',
  'back-end': 'Back-end',
  'full-stack': 'Full-stack'
}

export const POSITION_TAG_TYPES: Record<Position, 'primary' | 'success' | 'warning'> = {
  'front-end': 'primary',
  'back-end': 'success',
  'full-stack': 'warning'
}