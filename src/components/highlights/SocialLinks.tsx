
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function SocialLinks() {
  const { t } = useTranslation()

  const socials = [
    {
      name: 'TikTok',
      abbreviation: 'TT',
      description: t('highlightsPage.platforms.tiktok'),
      url: t('highlightsPage.social.tiktok'),
    },
    {
      name: 'Instagram',
      abbreviation: 'IG',
      description: t('highlightsPage.platforms.instagram'),
      url: t('highlightsPage.social.instagram'),
    },
  ]

  return (
    <section className="px-5 py-24 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
            BL4TBOY / SOCIAL
          </span>

          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            {t('highlightsPage.follow')}
          </h2>

          <p className="mt-4 text-sm leading-7 text-zinc-500">
            {t('highlightsPage.followDescription')}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex items-center justify-between border border-zinc-800 bg-zinc-950 p-6 transition hover:border-red-600/60 sm:p-8"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-12 w-12 items-center justify-center border border-zinc-800 bg-black transition group-hover:border-red-600">
                  <span className="text-sm font-black tracking-tighter text-zinc-400 transition group-hover:text-red-500">
                    {social.abbreviation}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black uppercase text-white">
                    {social.name}
                  </h3>

                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    {social.description}
                  </p>
                </div>
              </div>

              <ArrowUpRight className="h-5 w-5 text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
