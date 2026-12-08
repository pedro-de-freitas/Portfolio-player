
import { useTranslation } from 'react-i18next'
import type { HighlightCategory } from '../../data/highlights'

export type HighlightFilter = 'all' | HighlightCategory

interface Props {
  activeFilter: HighlightFilter
  onChange: (filter: HighlightFilter) => void
}

const filters: HighlightFilter[] = [
  'all',
  'outplays',
  'teamfights',
  'midlane',
  'tournaments',
  'gameplay',
]

export default function HighlightFilters({
  activeFilter,
  onChange,
}: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex gap-2 overflow-x-auto pb-3">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
          aria-pressed={activeFilter === filter}
          className={`shrink-0 border px-5 py-3 text-[10px] font-black uppercase tracking-[0.18em] transition ${
            activeFilter === filter
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-zinc-800 bg-zinc-950 text-zinc-500 hover:border-zinc-600 hover:text-white'
          }`}
        >
          {t(`highlightsPage.categories.${filter}`)}
        </button>
      ))}
    </div>
  )
}
