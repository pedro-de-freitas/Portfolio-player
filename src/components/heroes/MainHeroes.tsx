
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import HeroCard from './HeroCard'
import { mainHeroes } from '../../data/heroes'

interface MainHeroesProps {
  images: Record<string, string>
}

export default function MainHeroes({ images }: MainHeroesProps) {
  const { t } = useTranslation()

  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-[10px] font-bold tracking-[3px] text-brand-red-light">
            {t('heroesPage.mainsEyebrow')}
          </span>

          <h2 className="mt-2 font-heading text-3xl font-black uppercase sm:text-4xl">
            {t('heroesPage.mainsTitle').split(' ')[0]}{' '}
            <span className="text-brand-red">
              {t('heroesPage.mainsTitle').split(' ').slice(1).join(' ')}
            </span>
          </h2>
        </div>

        <span className="text-xs tracking-widest text-neutral-500">
          {mainHeroes.length} {t('heroesPage.heroCount')}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {mainHeroes.map((hero, index) => (
          <motion.div
            key={hero}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
          >
            <HeroCard
              name={hero}
              image={images[hero]}
              label={t('heroesPage.tiers.main')}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
