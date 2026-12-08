
import { motion } from 'framer-motion'
import { ExternalLink, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Highlight } from '../../data/highlights'

interface Props {
  highlight: Highlight
  index: number
}

export default function HighlightCard({ highlight, index }: Props) {
  const { t } = useTranslation()

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group overflow-hidden border border-zinc-800 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-red-600/60"
    >
      <a
        href={highlight.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="relative aspect-video overflow-hidden bg-zinc-900">
          {highlight.thumbnail && (
            <img
              src={highlight.thumbnail}
              alt={highlight.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          )}

          <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/50">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/40 backdrop-blur-sm transition group-hover:scale-110 group-hover:border-red-500 group-hover:bg-red-600">
              <Play className="ml-1 h-4 w-4 fill-white text-white" />
            </div>
          </div>

          <span className="absolute left-4 top-4 bg-black/80 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-red-500">
            {t(`highlightsPage.categories.${highlight.category}`)}
          </span>

          <span className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white">
            {t(`highlightsPage.platforms.${highlight.platform}`)}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wide text-white transition group-hover:text-red-500">
                {highlight.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-6 text-zinc-500">
                {highlight.description}
              </p>
            </div>

            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-red-500" />
          </div>
        </div>
      </a>
    </motion.article>
  )
}
