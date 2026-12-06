
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Crosshair,
  Shield,
  Globe2,
  Gamepad2,
  ArrowUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PlayerOverview() {
  const { t } = useTranslation()

  const information = [
    {
      icon: Crosshair,
      label: t('overview.role'),
      value: t('overview.roleValue'),
      detail: 'MID LANE',
    },
    {
      icon: Gamepad2,
      label: t('overview.game'),
      value: 'MOBILE LEGENDS',
      detail: 'BANG BANG',
    },
    {
      icon: Shield,
      label: t('overview.organization'),
      value: 'THROW GAMING',
      detail: 'TWG',
    },
    {
      icon: Globe2,
      label: t('overview.region'),
      value: t('overview.regionValue'),
      detail: 'BR',
    },
  ]

  return (
    <section
      id="player-overview"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0d0b0c] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-red/10 blur-[130px]" />

      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:55px_55px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-brand-red" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-red-light">
                {t('overview.eyebrow')}
              </span>
            </div>

            <h2 className="font-heading text-5xl font-black uppercase leading-none tracking-tight text-white md:text-7xl">
              {t('overview.title')}
              <span className="text-brand-red-light">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-neutral-400">
            {t('overview.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {information.map((info, index) => {
            const Icon = info.icon

            return (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[230px] overflow-hidden border border-white/[0.08] bg-white/[0.025] p-7 transition-colors duration-300 hover:border-brand-red/50 hover:bg-white/[0.045]"
              >
                <span className="absolute right-6 top-5 font-heading text-5xl font-black text-white/[0.05]">
                  0{index + 1}
                </span>

                <div className="mb-10 flex h-11 w-11 items-center justify-center border border-brand-red/30 bg-brand-red/10 transition-all duration-300 group-hover:bg-brand-red">
                  <Icon
                    size={20}
                    className="text-brand-red-light transition-colors group-hover:text-white"
                  />
                </div>

                <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-400">
                  {info.label}
                </span>

                <h3 className="font-heading text-2xl font-black uppercase tracking-wide text-white">
                  {info.value}
                </h3>

                <span className="mt-1 block text-[10px] font-bold tracking-[0.2em] text-brand-red-light">
                  {info.detail}
                </span>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red-light" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              {t('overview.status')}
            </span>
          </div>

          <Link
            to="/player"
            className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:text-brand-red-light"
          >
            {t('overview.discover')}

            <ArrowUpRight
              size={16}
              className="text-brand-red-light transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
