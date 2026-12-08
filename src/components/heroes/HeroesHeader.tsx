
import { Crosshair } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function HeroesHeader() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-brand-black px-6 py-20 sm:py-28 lg:px-10">
      <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-brand-red/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-5 flex items-center gap-3">
          <Crosshair size={16} className="text-brand-red-light" />
          <span className="text-[10px] font-bold tracking-[4px] text-brand-red-light">
            {t('heroesPage.eyebrow')}
          </span>
        </div>

        <h1 className="font-heading text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          {t('heroesPage.title').split(' ')[0]}{' '}
          <span className="text-brand-red">
            {t('heroesPage.title').split(' ').slice(1).join(' ')}.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
          {t('heroesPage.description')}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="border border-white/10 bg-white/5 px-4 py-2 text-[9px] font-bold tracking-[2px] text-neutral-300">
            {t('heroesPage.game')}
          </span>

          <span className="border border-brand-red/30 bg-brand-red/10 px-4 py-2 text-[9px] font-bold tracking-[2px] text-brand-red-light">
            {t('heroesPage.role')}
          </span>
        </div>
      </div>
    </section>
  )
}
