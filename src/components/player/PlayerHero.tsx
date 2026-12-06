
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Crosshair,
  ArrowDown,
  Snowflake,
  Brain,
  Swords,
  Users,
  Layers,
  Target,
} from 'lucide-react'
import playerPhoto from '../../assets/bl4tboy-foto.png'

const attributes = [
  { key: 'coldness', icon: Snowflake },
  { key: 'intelligence', icon: Brain },
  { key: 'drafting', icon: Swords },
  { key: 'teamplay', icon: Users },
  { key: 'heroPool', icon: Layers },
  { key: 'mentality', icon: Target },
]

export default function PlayerHero() {
  const { t } = useTranslation()

  return (
    <section className="relative flex min-h-[750px] items-center overflow-hidden bg-[#090909]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(169,39,46,0.2),transparent_50%)]" />

      <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:60px_60px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pt-20 md:px-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 py-16"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-brand-red" />

            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
              {t('playerPage.hero.eyebrow')}
            </span>
          </div>

          <h1 className="font-heading text-7xl font-black uppercase leading-[0.78] tracking-[-0.05em] text-white sm:text-8xl md:text-9xl">
            BL4T
            <span className="mt-3 block text-brand-red-light">
              BOY<span className="text-white">.</span>
            </span>
          </h1>

          <div className="mt-9 flex items-center gap-4">
            <Crosshair className="text-brand-red-light" size={22} />

            <span className="font-heading text-xl font-bold uppercase tracking-[0.2em] text-brand-silver">
              {t('playerPage.hero.role')}
            </span>
          </div>

          <p className="mt-7 max-w-md text-sm leading-7 text-neutral-400">
            {t('playerPage.hero.description')}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <span className="border border-white/10 bg-white/[0.04] px-4 py-3 text-[9px] font-bold tracking-[0.2em] text-neutral-300">
              MOBILE LEGENDS
            </span>

            <span className="border border-brand-red/30 bg-brand-red/10 px-4 py-3 text-[9px] font-bold tracking-[0.2em] text-brand-red-light">
              THROW GANING
            </span>
          </div>

          <div className="mt-16 flex items-center gap-3">
            <ArrowDown size={15} className="animate-bounce text-brand-red-light" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-neutral-500">
              {t('playerPage.hero.scroll')}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative flex min-h-[620px] items-end justify-center pb-44 lg:min-h-[700px]"
        >
          <div className="absolute bottom-[20%] h-[65%] w-[85%] rounded-full bg-brand-red/15 blur-[100px]" />

          <div className="absolute bottom-[22%] aspect-square w-[85%] rounded-full border border-white/[0.08]" />

          <div className="absolute bottom-[27%] aspect-square w-[75%] rounded-full border border-brand-red/20" />

          <img
            src={playerPhoto}
            alt="BL4TBOY"
            className="absolute bottom-36 z-10 max-h-[560px] w-full max-w-[560px] object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] lg:bottom-32 lg:max-h-[620px]"
          />

          <div className="absolute right-0 top-5 z-20 border-l-2 border-brand-red bg-black/70 px-5 py-3 backdrop-blur-md">
            <span className="block text-[9px] tracking-[0.25em] text-neutral-500">
              CURRENT ORGANIZATION
            </span>

            <strong className="font-heading text-lg tracking-wider text-white">
              THROW GANING
            </strong>
          </div>

          <div className="absolute bottom-3 left-0 right-0 z-20 border border-white/10 bg-black/80 p-4 backdrop-blur-xl md:p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-brand-red" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-brand-red-light">
                {t('playerPage.hero.attributes.title')}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {attributes.map((attribute, index) => {
                const Icon = attribute.icon

                return (
                  <motion.div
                    key={attribute.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-2 border border-white/[0.07] bg-white/[0.03] px-3 py-3 transition-colors hover:border-brand-red/40 hover:bg-brand-red/[0.06]"
                  >
                    <Icon size={17} className="shrink-0 text-brand-red-light" />

                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-200 sm:text-[10px]">
                      {t(`playerPage.hero.attributes.${attribute.key}`)}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-brand-red/50 to-transparent" />
    </section>
  )
}
