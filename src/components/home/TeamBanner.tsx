
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Shield, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import teamLogo from '../../assets/logo-team.webp'

export default function TeamBanner() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-[#080808] py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-red-950/20 blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:65px_65px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-brand-red" />

          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-red-light">
            {t('team.eyebrow')}
          </span>
        </motion.div>

        <div className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#171011] via-[#0d0b0c] to-[#080808] shadow-[0_25px_100px_rgba(0,0,0,0.35)]">
          <div className="absolute bottom-0 left-0 top-0 w-[3px] bg-brand-red" />

          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-red-950/[0.12] to-transparent" />

          <div className="relative grid min-h-[480px] items-center gap-12 px-8 py-14 md:px-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              <div className="mb-9 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/[0.08]">
                  <Shield size={22} className="text-red-500" />
                </div>

                <div>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.3em] text-neutral-500">
                    {t('team.label')}
                  </span>

                  <span className="mt-1 block text-sm font-bold uppercase tracking-[0.15em] text-white">
                    THROW GAMING
                  </span>
                </div>
              </div>

              <h2 className="font-heading text-6xl font-black uppercase leading-[0.85] tracking-[-0.04em] text-white sm:text-7xl md:text-8xl">
                THROW
                <span className="mt-2 block text-brand-red-light">
                  GAMING<span className="text-white">.</span>
                </span>
              </h2>

              <div className="mt-8 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-brand-red" />

                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                  MOBILE LEGENDS: BANG BANG
                </span>
              </div>

              <p className="mt-6 max-w-lg text-sm leading-7 text-neutral-400 md:text-base">
                {t('team.description')}
              </p>

              <Link
                to="/player"
                className="group/link mt-9 inline-flex items-center gap-5 rounded-sm border border-brand-red bg-brand-red px-7 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-transparent hover:text-brand-red-light hover:shadow-[0_0_25px_rgba(220,0,0,0.15)]"
              >
                {t('team.cta')}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="relative mx-auto flex w-full max-w-[430px] items-center justify-center py-8"
            >
              <div className="absolute h-64 w-64 rounded-full bg-red-600/15 blur-[90px] md:h-80 md:w-80" />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 55,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-red-500/30 md:h-[390px] md:w-[390px]"
              />

              <div className="absolute h-[250px] w-[250px] rounded-full border border-white/10 md:h-[340px] md:w-[340px]" />

              <motion.img
                src={teamLogo}
                alt="Throw Ganing Team Logo"
                animate={{ scale: [1, 1.035, 1] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 h-64 w-64 rounded-full border-2 border-red-600/50 bg-black object-cover shadow-[0_0_45px_rgba(220,0,0,0.25)] md:h-[370px] md:w-[370px]"
              />

              <div className="absolute bottom-0 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-[#100d0e]/95 px-5 py-3 backdrop-blur-md">
                <Trophy size={13} className="text-brand-red-light" />

                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-300">
                  THROW GAMING
                </span>
              </div>
            </motion.div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-red-600/70 via-white/10 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-600">
            BL4TBOY / THROW GAMING
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-600">
            COMPETITIVE PLAYER PORTFOLIO
          </span>
        </motion.div>
      </div>
    </section>
  )
}
