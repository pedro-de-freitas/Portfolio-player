
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { BookOpen, CalendarDays, Gamepad2 } from 'lucide-react'

export default function PlayerBiography() {
  const { t } = useTranslation()

  const paragraphs = [
    'playerPage.biography.p1',
    'playerPage.biography.p2',
    'playerPage.biography.p3',
    'playerPage.biography.p4',
    'playerPage.biography.p5',
  ]

  return (
    <section className="relative bg-[#0d0b0c] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
            {t('playerPage.biography.eyebrow')}
          </span>

          <h2 className="mt-5 font-heading text-5xl font-black uppercase text-white md:text-7xl">
            {t('playerPage.biography.title')}
            <span className="text-brand-red-light">.</span>
          </h2>
        </motion.div>

        <div className="grid gap-14 lg:grid-cols-[1fr_300px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-8 border-l-2 border-brand-red pl-6">
              <p className="font-heading text-2xl font-bold uppercase leading-snug text-white md:text-3xl">
                {t('playerPage.biography.quote')}
              </p>
            </div>

            <div className="space-y-6 text-sm leading-8 text-neutral-400 md:text-base">
              {paragraphs.map((key) => (
                <p key={key}>{t(key)}</p>
              ))}
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-fit border border-white/10 bg-white/[0.025] p-7"
          >
            <h3 className="mb-7 font-heading text-xl font-black uppercase tracking-wider text-white">
              {t('playerPage.biography.profile')}
            </h3>

            <div className="space-y-7">
              <div className="flex items-center gap-4">
                <CalendarDays className="text-brand-red-light" size={20} />

                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-neutral-500">
                    {t('playerPage.biography.started')}
                  </span>

                  <strong className="text-sm text-white">
                    JULY 2023
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Gamepad2 className="text-brand-red-light" size={20} />

                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-neutral-500">
                    {t('playerPage.biography.role')}
                  </span>

                  <strong className="text-sm text-white">
                    MID LANER
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <BookOpen className="text-brand-red-light" size={20} />

                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-neutral-500">
                    {t('playerPage.biography.competitiveSince')}
                  </span>

                  <strong className="text-sm text-white">
                    NOVEMBER 2023
                  </strong>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
