
export type HighlightCategory =
  | 'outplays'
  | 'teamfights'
  | 'midlane'
  | 'tournaments'
  | 'gameplay'

export type HighlightPlatform = 'tiktok' | 'instagram' | 'youtube'

export interface Highlight {
  id: number
  title: string
  description: string
  category: HighlightCategory
  platform: HighlightPlatform
  videoUrl: string
  postUrl: string
  thumbnail?: string
  featured?: boolean
}

export const highlights: Highlight[] = [
  {
    id: 1,
    title: 'BL4TBOY — DESTAQUE 01',
    description: 'Um dos momentos da minha trajetória no Mobile Legends.',
    category: 'gameplay',
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DS0eldkCQnR/embed/',
    postUrl: 'https://www.instagram.com/reel/DS0eldkCQnR/',
    featured: true,
  },
  {
    id: 2,
    title: 'BL4TBOY — DESTAQUE 02',
    description: 'Mais um momento da minha gameplay competitiva.',
    category: 'gameplay',
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DQwbeyKAFA8/embed/',
    postUrl: 'https://www.instagram.com/reel/DQwbeyKAFA8/',
  },
  {
    id: 3,
    title: 'BL4TBOY — DESTAQUE 03',
    description: 'Confira mais um dos meus momentos dentro do jogo.',
    category: 'gameplay',
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DgsSkMNq85l/embed/',
    postUrl: 'https://www.instagram.com/reel/DgsSkMNq85l/',
  },
]
