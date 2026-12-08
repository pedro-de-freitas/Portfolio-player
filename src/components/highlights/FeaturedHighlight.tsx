
import { motion } from 'framer-motion'
import { Play, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Highlight } from '../../data/highlights'

interface Props {
  highlight?: Highlight
}

export default function FeaturedHighlight({ highlight }: Props) {
  const { t } = useTranslation()

  if (!highlight) {
    return (
      <section className="px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
              {t('highlightsPage.featured')}
            </span>
          </div>

          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden border border-zinc-800 bg-zinc-950 sm:min-h-[420px]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.12),transparent_65%)]" />

            <div className="relative z-10 px-6 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10">
                <Play className="ml-1 h-6 w-6 fill-red-500 text-red-500" />
              </div>

              <h2 className="text-xl font-black uppercase tracking-wider text-white sm:text-2xl">
                {t('highlightsPage.empty')}
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-500">
                {t('highlightsPage.emptyDescription')}
              </p>
            </div>

            <span className="absolute left-5 top-5 text-[10px] font-bold tracking-[0.3em] text-zinc-700">
              BL4TBOY / 001
            </span>
            <span className="absolute bottom-5 right-5 text-[10px] font-bold tracking-[0.3em] text-zinc-700">
              HIGHLIGHTS
            </span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-5 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-red-500" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
            {t('highlightsPage.featured')}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden border border-zinc-800 bg-zinc-950 lg:grid-cols-[1.5fr_1fr]"
        >
          <div className="relative aspect-video bg-black">
            {highlight.videoUrl ? (
              <iframe
                src={highlight.videoUrl}
                title={highlight.title}
                className="absolute inset-0 h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : highlight.thumbnail ? (
              <img
                src={highlight.thumbnail}
                alt={highlight.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Play className="h-12 w-12 text-red-500" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <span className="mb-5 w-fit border border-red-500/30 bg-red-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-red-500">
              {t('highlightsPage.featuredLabel')}
            </span>

            <h2 className="text-2xl font-black uppercase text-white sm:text-3xl">
              {highlight.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-zinc-400">
              {highlight.description}
            </p>

            <a
              href={highlight.platform === 'tiktok' || highlight.platform === 'instagram' || highlight.platform === 'youtube' ? highlight.videoUrl : undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-3 text-xs font-bold uppercase tracking-widest text-white transition hover:text-red-500"
            >
              {t('highlightsPage.watch')}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
