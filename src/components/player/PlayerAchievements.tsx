
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Trophy, Medal, Award } from 'lucide-react'

export default function PlayerAchievements() {
  const { t } = useTranslation()

  return (
    <section className="relative bg-[#0d0b0c] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
            {t('playerPage.achievements.eyebrow')}
          </span>

          <h2 className="mt-5 font-heading text-5xl font-black uppercase text-white md:text-7xl">
            {t('playerPage.achievements.title')}
            <span className="text-brand-red-light">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-500">
            {t('playerPage.achievements.description')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-[#171112] to-[#0b090a] p-8 md:p-14"
        >
          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-brand-red/10 blur-[100px]" />

          <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr_auto]">
            <div className="flex h-24 w-24 items-center justify-center border border-brand-red/30 bg-brand-red/[0.07]">
              <Trophy size={42} strokeWidth={1.2} className="text-brand-red-light" />
            </div>

            <div>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-brand-red-light">
                {t('playerPage.achievements.future')}
              </span>

              <h3 className="mt-3 font-heading text-3xl font-black uppercase text-white md:text-4xl">
                {t('playerPage.achievements.firstTitle')}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-500">
                {t('playerPage.achievements.empty')}
              </p>
            </div>

            <div className="flex gap-3 text-neutral-700">
              <Medal size={25} />
              <Award size={25} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
