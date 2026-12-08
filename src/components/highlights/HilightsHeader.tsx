
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Crosshair } from 'lucide-react'

export default function HighlightsHeader() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-red-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">
              {t('highlightsPage.eyebrow')}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl lg:text-8xl">
                {t('highlightsPage.title')}
                <br />
                <span className="text-red-600">
                  {t('highlightsPage.titleHighlight')}
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                {t('highlightsPage.description')}
              </p>
            </div>

            <div className="hidden items-center gap-3 border-l border-zinc-800 pl-6 lg:flex">
              <Crosshair className="h-8 w-8 text-red-500" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white">
                  BL4TBOY
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                  Mid Lane · Competitive Player
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
