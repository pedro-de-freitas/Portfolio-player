
import { useTranslation } from 'react-i18next'
import type { Highlight } from '../../data/highlights'
import HighlightCard from './HighlightCard'

interface Props {
  items: Highlight[]
}

export default function HighlightsGrid({ items }: Props) {
  const { t } = useTranslation()

  if (items.length === 0) {
    return (
      <div className="border border-dashed border-zinc-800 px-6 py-16 text-center">
        <p className="text-sm font-black uppercase tracking-widest text-zinc-300">
          {t('highlightsPage.empty')}
        </p>
        <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-zinc-500">
          {t('highlightsPage.emptyDescription')}
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((highlight, index) => (
        <HighlightCard
          key={highlight.id}
          highlight={highlight}
          index={index}
        />
      ))}
    </div>
  )
}
