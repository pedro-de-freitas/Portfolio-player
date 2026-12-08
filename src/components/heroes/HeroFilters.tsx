
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface HeroFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  selectedTier: string
  onTierChange: (value: string) => void
}

const filters = [
  { translationKey: 'all', value: 'all' },
  { translationKey: 'main', value: 'main' },
  { translationKey: 'mastered', value: 'mastered' },
  { translationKey: 'training', value: 'training' },
  { translationKey: 'lowUsage', value: 'lowUsage' },
]

export default function HeroFilters({
  search,
  onSearchChange,
  selectedTier,
  onTierChange,
}: HeroFiltersProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-5">
      <div className="relative max-w-md">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t('heroesPage.search')}
          aria-label={t('heroesPage.search')}
          className="w-full border border-white/10 bg-brand-dark py-3 pl-11 pr-4 text-xs tracking-wider text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-brand-red/60"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onTierChange(filter.value)}
            aria-pressed={selectedTier === filter.value}
            className={`border px-3 py-2 text-[9px] font-bold tracking-widest transition-all ${
              selectedTier === filter.value
                ? 'border-brand-red bg-brand-red text-white'
                : 'border-white/10 bg-white/5 text-neutral-400 hover:border-white/30 hover:text-white'
            }`}
          >
            {t(`heroesPage.filters.${filter.translationKey}`)}
          </button>
        ))}
      </div>
    </div>
  )
}
