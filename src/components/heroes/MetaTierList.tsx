
import { useTranslation } from 'react-i18next'
import HeroTierList from './HeroTierList'
import { metaTiers } from '../../data/heroes'

interface MetaTierListProps {
  images: Record<string, string>
}

export default function MetaTierList({
  images,
}: MetaTierListProps) {
  const { t } = useTranslation()

  return (
    <HeroTierList
      title={t('heroesPage.metaTitle')}
      eyebrow={t('heroesPage.metaEyebrow')}
      tiers={metaTiers}
      images={images}
      type="meta"
    />
  )
}
