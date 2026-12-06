
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronRight } from 'lucide-react'

const career = [
  { date: 'JUL 2023', title: 'playerPage.timeline.start', teams: 'playerPage.timeline.startDetail' },
  { date: 'NOV 2023', title: 'HTG', teams: 'playerPage.timeline.htg' },
  { date: '2024', title: 'playerPage.timeline.amateur', teams: 'F4E · FLAWLESS · NINE RENEGADES · ECHO' },
  { date: 'JAN — JUN 2025', title: 'ITILIECOS', teams: 'playerPage.timeline.itiliecos' },
  { date: '2025 — 2026', title: 'playerPage.timeline.next', teams: 'LYONS · FLUX' },
  { date: 'JUN 2026', title: 'playerPage.timeline.break', teams: 'playerPage.timeline.breakDetail' },
  { date: '27 NOV 2026', title: 'THROW GANING', teams: 'playerPage.timeline.return', current: true },
]

export default function CareerTimeline() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-[#090909] py-24 md:py-32">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-950/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
            {t('playerPage.timeline.eyebrow')}
          </span>

          <h2 className="mt-5 font-heading text-5xl font-black uppercase text-white md:text-7xl">
            {t('playerPage.timeline.title')}
            <span className="text-brand-red-light">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500">
            {t('playerPage.timeline.description')}
          </p>
        </motion.div>

        <div className="relative ml-2 space-y-0 border-l border-white/10 md:ml-5">
          {career.map((entry, index) => (
            <motion.div
              key={entry.date}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="relative pb-12 pl-8 last:pb-0 md:pl-14"
            >
              <span className={`absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full ${entry.current ? 'bg-brand-red shadow-[0_0_15px_rgba(195,49,57,0.9)]' : 'bg-neutral-600'}`} />

              <div className={`relative border p-6 transition-colors duration-300 md:p-8 ${entry.current ? 'border-brand-red/40 bg-brand-red/[0.06]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20'}`}>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[9px] font-bold tracking-[0.25em] text-brand-red-light">
                      {entry.date}
                    </span>

                    <h3 className="mt-2 font-heading text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
                      {entry.title.startsWith('playerPage.') ? t(entry.title) : entry.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-neutral-500">
                      {entry.teams.startsWith('playerPage.') ? t(entry.teams) : entry.teams}
                    </p>
                  </div>

                  {entry.current && (
                    <span className="flex w-fit items-center gap-2 border border-brand-red/30 bg-brand-red/10 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-brand-red-light">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red-light" />
                      {t('playerPage.timeline.current')}
                    </span>
                  )}

                  {!entry.current && (
                    <ChevronRight size={18} className="hidden text-neutral-700 sm:block" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
