
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function ContactHeader() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-red-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-red-900/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">
              {t('contactPage.eyebrow')}
            </span>
          </div>

          <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-7xl lg:text-8xl">
            {t('contactPage.title')}
            <br />
            <span className="text-red-600">
              {t('contactPage.titleHighlight')}
            </span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              {t('contactPage.description')}
            </p>

            <div className="flex w-fit items-center gap-3 border border-zinc-800 bg-zinc-950/70 px-4 py-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>

              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                {t('contactPage.availability')}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
