
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Shield, Swords } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function TeamBanner() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-brand-black py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand-red/10 blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(45deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:35px_35px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="h-px w-9 bg-brand-red" />

          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-red-light">
            {t('team.eyebrow')}
          </span>
        </motion.div>

        <div className="group relative overflow-hidden border border-white/10 bg-[#100d0e]">
          <div className="absolute bottom-0 left-0 top-0 w-1 bg-brand-red" />

          <span className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 font-heading text-[17rem] font-black leading-none text-white/[0.025] transition-transform duration-1000 group-hover:-translate-x-8 lg:block">
            TWG
          </span>

          <div className="relative grid min-h-[380px] grid-cols-1 items-center gap-12 p-8 md:p-14 lg:grid-cols-[1fr_auto] lg:p-20">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center border border-brand-red/40 bg-brand-red/10 transition-colors duration-300 group-hover:bg-brand-red/20">
                  <Shield size={27} className="text-brand-red-light" />
                </div>

                <div>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                    {t('team.label')}
                  </span>

                  <span className="font-heading text-xl font-black uppercase tracking-widest text-white">
                    TWG
                  </span>
                </div>
              </div>

              <h2 className="font-heading text-5xl font-black uppercase leading-[0.9] tracking-tight text-white md:text-7xl lg:text-8xl">
                TROWN
                <span className="block text-brand-red-light">
                  GAMING<span className="text-white">.</span>
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-neutral-400 md:text-base">
                {t('team.description')}
              </p>

              <Link
                to="/player"
                className="group/link mt-10 inline-flex items-center gap-4 bg-brand-red px-7 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-brand-red-light hover:shadow-[0_0_30px_rgba(169,39,46,0.3)]"
              >
                {t('team.cta')}

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="relative mx-auto flex h-48 w-48 items-center justify-center lg:h-64 lg:w-64"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-0 rounded-full border border-dashed border-brand-red/30"
              />

              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-7 rounded-full border border-brand-red/20" />

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative flex h-32 w-32 items-center justify-center border border-brand-red/40 bg-brand-red/10 lg:h-40 lg:w-40"
              >
                <Swords
                  size={65}
                  strokeWidth={1}
                  className="text-brand-red-light"
                />
              </motion.div>

              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#100d0e] px-4 font-heading text-sm font-black tracking-[0.3em] text-brand-silver">
                TWG
              </span>
            </motion.div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-brand-red/70 via-white/10 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-600">
            BL4TBOY / TROWN GAMING
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-600">
            MOBILE LEGENDS: BANG BANG
          </span>
        </motion.div>
      </div>
    </section>
  )
}
