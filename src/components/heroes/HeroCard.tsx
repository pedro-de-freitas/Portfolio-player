
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Swords } from 'lucide-react'

interface HeroCardProps {
  name: string
  image?: string
  label?: string
  compact?: boolean
}

export default function HeroCard({
  name,
  image,
  label,
  compact = false,
}: HeroCardProps) {
  const [imageError, setImageError] = useState(false)
  const { t } = useTranslation()

  return (
    <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-brand-dark transition-all duration-500 hover:-translate-y-1 hover:border-brand-red/60">
      <div className={`relative overflow-hidden ${compact ? 'aspect-square' : 'aspect-[4/5]'}`}>
        {image && !imageError ? (
          <img
            src={image}
            alt={`${name} - ${t('heroesPage.game')}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-900 to-brand-black">
            <Swords size={32} className="text-neutral-700" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/10 to-transparent" />

        {label && (
          <span className="absolute left-2 top-2 rounded bg-brand-red px-2 py-1 text-[8px] font-black tracking-widest text-white">
            {label}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-3">
          <h3 className="font-heading text-sm font-black uppercase tracking-wider text-white sm:text-base">
            {name}
          </h3>
        </div>
      </div>
    </article>
  )
}
