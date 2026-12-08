
export type HeroTier =
  | 'main'
  | 'mastered'
  | 'training'
  | 'lowUsage'

export type MetaTier =
  | 'meta'
  | 'strong'
  | 'situational'
  | 'playable'
  | 'offMeta'

export interface HeroData {
  name: string
  mastery?: HeroTier
  meta?: MetaTier
}

export const mainHeroes = [
  'Gord',
  'Zhuxin',
  'Valentina',
  'Cecilion',
  'Pharsa',
  'Yve',
  'Estes',
  'Rafaela',
  'Vexana',
  'Aurora',
  'Zhask',
]

export const masteryTiers: {
  id: HeroTier
  label: string
  heroes: string[]
}[] = [
  {
    id: 'main',
    label: 'MAIN',
    heroes: [
      'Gord',
      'Zhuxin',
      'Valentina',
      'Cecilion',
      'Pharsa',
      'Yve',
      'Estes',
      'Rafaela',
      'Vexana',
      'Aurora',
      'Zhask',
    ],
  },
  {
    id: 'mastered',
    label: 'JOGO MUITO BEM',
    heroes: [
      'Novaria',
      'Odette',
      'Kadita',
      'Angela',
      'Faramis',
      'Xavier',
      'Luo Yi',
      'Eudora',
      'Valir',
      'Kimmy',
      'Lylia',
      'Zetian',
    ],
  },
  {
    id: 'training',
    label: 'EM TREINAMENTO',
    heroes: ['Selena', 'Lunox'],
  },
  {
    id: 'lowUsage',
    label: 'POUCO UTILIZADOS',
    heroes: [
      'Vale',
      "Chang'e",
      'Nana',
      'Mathilda',
      'Cyclops',
      'Kagura',
    ],
  },
]

export const metaTiers: {
  id: MetaTier
  label: string
  heroes: string[]
}[] = [
  {
    id: 'meta',
    label: 'META',
    heroes: ['Zhuxin', 'Valentina', 'Kimmy', 'Lylia', 'Pharsa'],
  },
  {
    id: 'strong',
    label: 'FORTE',
    heroes: [
      'Rafaela',
      'Estes',
      'Cecilion',
      'Eudora',
      'Selena',
      'Zetian',
      'Valir',
      'Yve',
      'Novaria',
      'Xavier',
    ],
  },
  {
    id: 'situational',
    label: 'SITUACIONAL',
    heroes: [
      'Angela',
      'Aurora',
      'Faramis',
      'Lunox',
      'Luo Yi',
      'Gord',
      'Vexana',
      'Kadita',
    ],
  },
  {
    id: 'playable',
    label: 'JOGÁVEL',
    heroes: ['Mathilda', 'Kagura', 'Odette'],
  },
  {
    id: 'offMeta',
    label: 'OFF META',
    heroes: [
      'Zhask',
      'Vale',
      "Chang'e",
      'Nana',
      'Cyclops',
    ],
  },
]

export const allHeroNames = Array.from(
  new Set([
    ...mainHeroes,
    ...masteryTiers.flatMap((tier) => tier.heroes),
    ...metaTiers.flatMap((tier) => tier.heroes),
  ]),
)
