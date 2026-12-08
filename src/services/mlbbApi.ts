
const API_URL = 'https://mlbbdex.com/api/v1'
const IMAGE_BASE_URL = 'https://mlbbdex.com'

interface APIResponse<T> {
  data: T
  total?: number
  source?: {
    name?: string
    url?: string
    license?: string
  }
}

interface MLBBHero {
  name: string
  slug: string
  [key: string]: unknown
}

interface ImageCandidate {
  url: string
  score: number
}

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`MLBBDex: ${response.status}`)
  }

  return response.json()
}

function normalizeName(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

function resolveImageUrl(value: string): string {
  if (!value || value.startsWith('data:')) {
    return ''
  }

  try {
    return new URL(value, IMAGE_BASE_URL).toString()
  } catch {
    return ''
  }
}

function collectImages(
  value: unknown,
  candidates: ImageCandidate[] = [],
  parentKey = '',
) {
  if (typeof value === 'string') {
    const url = resolveImageUrl(value)

    if (!url || !/\.(png|jpe?g|webp|avif)(\?.*)?$/i.test(url)) {
      return candidates
    }

    const key = parentKey.toLowerCase()
    let score = 0

    if (key.includes('splash')) score += 100
    if (key.includes('illustration')) score += 90
    if (key.includes('artwork')) score += 85
    if (key.includes('portrait')) score += 70
    if (key.includes('image')) score += 50
    if (key.includes('visual')) score += 40
    if (key.includes('icon')) score += 20
    if (key.includes('skin')) score -= 100

    candidates.push({ url, score })
    return candidates
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectImages(item, candidates, parentKey))
    return candidates
  }

  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      collectImages(item, candidates, key)
    })
  }

  return candidates
}

function getBestHeroImage(hero: MLBBHero): string {
  const candidates = collectImages(hero)

  candidates.sort((a, b) => b.score - a.score)

  return candidates[0]?.url || ''
}

export async function getHeroes(): Promise<MLBBHero[]> {
  const response = await fetchJSON<APIResponse<MLBBHero[]>>(
    `${API_URL}/heroes`,
  )

  return response.data
}

export async function getHeroImages(
  heroNames: string[],
): Promise<Record<string, string>> {
  const heroes = await getHeroes()

  const requests = heroNames.map(async (name) => {
    const normalizedName = normalizeName(name)

    const hero = heroes.find(
      (item) => normalizeName(item.name) === normalizedName,
    )

    if (!hero?.slug) {
      return [name, ''] as const
    }

    try {
      const response = await fetchJSON<APIResponse<MLBBHero>>(
        `${API_URL}/heroes/${encodeURIComponent(hero.slug)}`,
      )

      const details = response.data
      const image = getBestHeroImage(details)

      return [name, image] as const
    } catch {
      return [name, getBestHeroImage(hero)] as const
    }
  })

  const results = await Promise.all(requests)

  return Object.fromEntries(results)
}
