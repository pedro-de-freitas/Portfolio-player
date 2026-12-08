
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import HeroCard from './HeroCard'

interface Tier {
  id: string
  label: string
  heroes: string[]
}

interface HeroTierListProps {
  title: string
  eyebrow: string
  tiers: Tier[]
  images: Record<string, string>
  type: 'mastery' | 'meta'
}

const tierStyles: Record<string, string> = {
  main: 'border-brand-red/50 bg-brand-red/10 text-brand-red-light',
  mastered: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
  training: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  lowUsage: 'border-neutral-600 bg-neutral-800/50 text-neutral-400',
  meta: 'border-brand-red/50 bg-brand-red/10 text-brand-red-light',
  strong: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
  situational: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  playable: 'border-neutral-500/40 bg-neutral-700/30 text-neutral-300',
  offMeta: 'border-neutral-700 bg-neutral-900 text-neutral-500',
}

export default function HeroTierList({
  title,
  eyebrow,
  tiers,
  images,
  type,
}: HeroTierListProps) {
  const { t } = useTranslation()

  const masteryNote = t('heroesPage.masteryNote')
  const metaNote = t('heroesPage.metaNote')

  return (
    <section className="space-y-8">
      <div>
        <span className="text-[10px] font-bold tracking-[3px] text-brand-red-light">
          {eyebrow}
        </span>

        <h2 className="mt-2 font-heading text-3xl font-black uppercase sm:text-4xl">
          {title}
        </h2>
      </div>

      <div className="space-y-4">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="overflow-hidden rounded-xl border border-white/10 bg-brand-dark"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex min-w-12 items-center justify-center border px-3 py-1.5 text-[9px] font-black tracking-widest ${tierStyles[tier.id] ?? tierStyles.offMeta}`}
                >
                  {t(`heroesPage.tiers.${tier.id}`, {
                    defaultValue: tier.label,
                  })}
                </span>
              </div>

              <span className="text-[10px] tracking-widest text-neutral-500">
                {tier.heroes.length} {t('heroesPage.picks')}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 p-3 sm:grid-cols-4 sm:p-4 md:grid-cols-5 lg:grid-cols-6">
              {tier.heroes.map((hero) => (
                <HeroCard
                  key={hero}
                  name={hero}
                  image={images[hero]}
                  compact
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-[10px] leading-5 text-neutral-600">
        {type === 'mastery' ? masteryNote : metaNote}
      </p>
    </section>
  )
}
