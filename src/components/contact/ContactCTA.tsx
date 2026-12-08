
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function ContactCTA() {
  const { t } = useTranslation()

  return (
    <section className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl overflow-hidden border border-red-900/40 bg-zinc-950 px-7 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]" />

        <div className="relative z-10 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
              {t('contactPage.ctaEyebrow')}
            </span>
          </div>

          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-5xl">
            {t('contactPage.ctaTitle')}
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400">
            {t('contactPage.ctaDescription')}
          </p>

          <a
            href="mailto:pedrohenriquedefreitasvl@gmail.com"
            className="mt-9 inline-flex items-center gap-3 bg-red-600 px-7 py-4 text-xs font-black uppercase tracking-widest text-white transition hover:bg-red-700"
          >
            <Mail className="h-4 w-4" />
            {t('contactPage.ctaButton')}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="pointer-events-none absolute bottom-5 right-8 hidden text-7xl font-black tracking-tighter text-white/[0.025] lg:block">
          BL4TBOY
        </div>
      </motion.div>

      <p className="mt-8 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
        {t('contactPage.footer')}
      </p>
    </section>
  )
}
