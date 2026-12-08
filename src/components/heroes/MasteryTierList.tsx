
import { useTranslation } from 'react-i18next'
import HeroTierList from './HeroTierList'
import { masteryTiers } from '../../data/heroes'

interface MasteryTierListProps {
  images: Record<string, string>
}

export default function MasteryTierList({
  images,
}: MasteryTierListProps) {
  const { t } = useTranslation()

  return (
    <HeroTierList
      title={t('heroesPage.masteryTitle')}
      eyebrow={t('heroesPage.masteryEyebrow')}
      tiers={masteryTiers}
      images={images}
      type="mastery"
    />
  )
}
