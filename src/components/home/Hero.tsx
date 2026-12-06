
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Crosshair } from 'lucide-react'

import playerPhoto from '../../assets/bl4tboy-foto.png'

export default function Hero() {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70])

  const entrance = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.8,
        ease: 'easeOut' as const,
      },
    },
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-brand-black"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(169,39,46,0.18),transparent_48%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(90deg,#090909_0%,rgba(9,9,9,0.96)_40%,rgba(9,9,9,0.35)_100%)]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:65px_65px]" />

        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-red/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl grid-cols-1 items-center px-6 pt-16 md:px-10 lg:grid-cols-2 lg:pt-0">

        <motion.div
          style={reducedMotion ? undefined : { y: contentY }}
          initial="hidden"
          animate="visible"
          className="relative z-20 flex flex-col items-start pb-12 lg:py-20"
        >
          <motion.div
            variants={entrance}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-brand-red-light" />

            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-brand-silver">
              {t('hero.eyebrow')}
            </span>
          </motion.div>

          <motion.div variants={entrance}>
            <h1 className="font-heading text-[clamp(4.5rem,10vw,8.5rem)] font-black uppercase leading-[0.78] tracking-[-0.045em] text-white">
              BL4T
              <span className="block text-brand-red-light">
                BOY<span className="text-white">.</span>
              </span>
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-brand-red" />

              <p className="font-heading text-xl font-bold uppercase tracking-[0.22em] text-brand-silver md:text-2xl">
                {t('hero.title')}
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={entrance}
            className="mt-8 max-w-lg space-y-3"
          >
            <p className="text-sm leading-7 text-neutral-300 md:text-base">
              {t('hero.description')}
            </p>

            <p className="text-sm leading-7 text-neutral-500">
              {t('hero.description2')}
            </p>
          </motion.div>

          <motion.div
            variants={entrance}
            className="mt-8 flex items-center gap-4 border-l-2 border-brand-red pl-4"
          >
            <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03]">
              <Crosshair size={19} className="text-brand-red-light" />
            </div>

            <div>
              <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-500">
                {t('hero.profile')}
              </span>

              <span className="font-heading text-lg font-bold uppercase tracking-wider text-white">
                {t('hero.role')}
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={entrance}
            className="mt-10 flex w-full flex-wrap items-center gap-4"
          >
            <Link
              to="/player"
              className="group flex items-center gap-4 bg-brand-red px-7 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-brand-red-light hover:shadow-[0_0_35px_rgba(169,39,46,0.35)]"
            >
              {t('hero.explore')}

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/highlights"
              className="group flex items-center gap-3 border border-white/15 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300 transition-all duration-300 hover:border-brand-red hover:text-white"
            >
              {t('hero.watch')}

              <ArrowUpRight
                size={15}
                className="text-brand-red-light transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={entrance}
            className="mt-14 hidden items-center gap-3 lg:flex"
          >
            <span className="h-px w-8 bg-neutral-700" />

            <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-600">
              {t('hero.caption')}
            </span>
          </motion.div>
        </motion.div>

        <div className="relative flex min-h-[480px] items-end justify-center lg:min-h-[750px]">

          <div className="pointer-events-none absolute bottom-10 left-1/2 h-[65%] w-[75%] -translate-x-1/2 rounded-full bg-brand-red/15 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute bottom-[12%] left-1/2 aspect-square w-[75%] -translate-x-1/2 rounded-full border border-white/[0.07]"
          >
            <div className="absolute inset-5 rounded-full border border-brand-red/15" />
            <div className="absolute inset-12 rounded-full border border-white/[0.04]" />
          </motion.div>

          <div className="pointer-events-none absolute right-0 top-[20%] hidden h-52 w-px bg-gradient-to-b from-transparent via-brand-red/60 to-transparent lg:block" />

          <motion.div
            style={
              reducedMotion
                ? undefined
                : { y: imageY, scale: imageScale }
            }
            initial={{ opacity: 0, x: 70, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 1.1,
              delay: reducedMotion ? 0 : 0.2,
              ease: 'easeOut',
            }}
            className="relative z-10 flex h-full w-full items-end justify-center"
          >
            <img
              src={playerPhoto}
              alt="BL4TBOY - Mobile Legends Mid Laner"
              className="relative z-10 max-h-[720px] w-full max-w-[570px] object-contain object-bottom drop-shadow-[0_15px_45px_rgba(0,0,0,0.65)]"
            />

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-28 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute right-0 top-[22%] z-20 hidden border-l-2 border-brand-red bg-black/60 px-5 py-3 backdrop-blur-md md:block"
          >
            <span className="block text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-500">
              BL4TBOY
            </span>

            <span className="font-heading text-xl font-black uppercase tracking-wider text-white">
              MID LANER
            </span>
          </motion.div>

          <span className="pointer-events-none absolute right-[-15px] top-1/2 hidden -translate-y-1/2 rotate-90 font-heading text-7xl font-black uppercase tracking-[0.15em] text-white/[0.025] xl:block">
            BL4TBOY
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[8px] font-bold uppercase tracking-[0.35em] text-neutral-500">
          SCROLL TO EXPLORE
        </span>

        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} className="text-brand-red-light" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brand-red/50 to-transparent" />
    </section>
  )
}
