
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Globe2, Crown, Target, Star } from 'lucide-react'

const regions = [
  'PHILIPPINES',
  'MALAYSIA',
  'MYANMAR',
  'SINGAPORE',
]

const teams = [
  { name: 'ONIC PH', featured: true },
  { name: 'TEAM REY', featured: false },
  { name: 'YANGOR GALACTICOS', featured: false },
  { name: 'TEAM SPIRIT', featured: false },
  { name: 'NAVI', featured: false },
  { name: 'EVIL', featured: false },
  { name: 'AURORA TURKEY', featured: false },
  { name: 'TEAM LIQUID', featured: false },
]

export default function PlayerAmbitions() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-[#080808] py-24 md:py-32">
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-950/15 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
            {t('playerPage.ambitions.eyebrow')}
          </span>

          <h2 className="mt-5 font-heading text-5xl font-black uppercase text-white md:text-7xl">
            {t('playerPage.ambitions.title')}
            <span className="text-brand-red-light">.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl border border-white/10 bg-white/[0.025] p-8 text-center md:p-14"
        >
          <Crown
            size={42}
            className="mx-auto text-brand-red-light"
            strokeWidth={1.2}
          />

          <h3 className="mt-7 font-heading text-3xl font-black uppercase text-white md:text-5xl">
            {t('playerPage.ambitions.dream')}
          </h3>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-neutral-400 md:text-base">
            {t('playerPage.ambitions.description')}
          </p>

          <div className="my-10 h-px bg-gradient-to-r from-transparent via-brand-red/40 to-transparent" />

          <div className="mb-6 flex items-center justify-center gap-3">
            <Globe2 size={17} className="text-brand-red-light" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-neutral-400">
              {t('playerPage.ambitions.regions')}
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {regions.map((region, index) => (
              <motion.span
                key={region}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="border border-white/10 bg-black/30 px-4 py-3 text-[9px] font-bold tracking-[0.18em] text-neutral-300 transition-colors duration-300 hover:border-red-500/50 hover:text-white"
              >
                {region}
              </motion.span>
            ))}
          </div>

          <div className="my-12 h-px bg-gradient-to-r from-transparent via-brand-red/40 to-transparent" />

          <div className="mb-7 flex items-center justify-center gap-3">
            <Star size={17} className="text-brand-red-light" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-neutral-400">
              {t('playerPage.ambitions.inspiration')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {teams.map((team, index) => (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className={`flex min-h-16 items-center justify-center border px-3 py-4 text-center transition-all duration-300 ${
                  team.featured
                    ? 'border-red-500/60 bg-red-600/10 text-white shadow-[0_0_25px_rgba(220,0,0,0.12)]'
                    : 'border-white/10 bg-black/30 text-neutral-400 hover:border-red-500/40 hover:text-white'
                }`}
              >
                <span className="text-[9px] font-black tracking-[0.12em] sm:text-[10px]">
                  {team.name}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-brand-red-light">
            <Target size={15} />
            {t('playerPage.ambitions.motto')}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
