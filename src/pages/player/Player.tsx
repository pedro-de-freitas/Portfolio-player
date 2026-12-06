import CareerTimeline from '../../components/player/CareerTimeline'
import PlayerAchievements from '../../components/player/PlayerAchievements'
import PlayerAmbitions from '../../components/player/PlayerAmbitions'
import PlayerBiography from '../../components/player/PlayerBiography'
import PlayerHero from '../../components/player/PlayerHero'

export default function Player() {
  return (
    <main className="overflow-hidden bg-brand-black">
      <PlayerHero />
      <PlayerBiography />
      <CareerTimeline />
      <PlayerAchievements />
      <PlayerAmbitions />
    </main>
  )
}
