
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import HighlightsHeader from '../../components/highlights/HilightsHeader'
import FeaturedHighlight from '../../components/highlights/FeaturedHighlight'
import HighlightFilters, {
  type HighlightFilter,
} from '../../components/highlights/HighlightFilters'
import HighlightsGrid from '../../components/highlights/HighlightsGrid'
import SocialLinks from '../../components/highlights/SocialLinks'
import { highlights } from '../../data/highlights'

export default function Highlights() {
  const { t } = useTranslation()
  const [activeFilter, setActiveFilter] = useState<HighlightFilter>('all')

  const featuredHighlight = highlights.find((item) => item.featured)

  const filteredHighlights = useMemo(() => {
    const videos = highlights.filter((item) => !item.featured)

    if (activeFilter === 'all') {
      return videos
    }

    return videos.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808]">
      <HighlightsHeader />

      <div className="space-y-24 pb-10">
        <FeaturedHighlight highlight={featuredHighlight} />

        <section className="px-5 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                  BL4TBOY / VIDEO ARCHIVE
                </span>

                <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
                  {t('highlightsPage.latest')}
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
                  {t('highlightsPage.latestDescription')}
                </p>
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                {String(filteredHighlights.length).padStart(2, '0')} / VIDEOS
              </span>
            </div>

            <div className="mb-8">
              <HighlightFilters
                activeFilter={activeFilter}
                onChange={setActiveFilter}
              />
            </div>

            <HighlightsGrid items={filteredHighlights} />
          </div>
        </section>

        <SocialLinks />
      </div>
    </main>
  )
}
