
import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, LoaderCircle } from 'lucide-react'

import HeroesHeader from '../../components/heroes/HeroesHeader'
import MainHeroes from '../../components/heroes/MainHeroes'
import HeroFilters from '../../components/heroes/HeroFilters'
import HeroCard from '../../components/heroes/HeroCard'
import MasteryTierList from '../../components/heroes/MasteryTierList'
import MetaTierList from '../../components/heroes/MetaTierList'

import {
  allHeroNames,
  masteryTiers,
} from '../../data/heroes'

import { getHeroImages } from '../../services/mlbbApi'

export default function Heroes() {
  const [images, setImages] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [search, setSearch] = useState('')
  const [selectedTier, setSelectedTier] = useState('all')

  useEffect(() => {
    let active = true

    async function loadHeroes() {
      try {
        setLoading(true)
        setError(false)

        const result = await getHeroImages(allHeroNames)

        if (active) {
          setImages(result)
        }
      } catch {
        if (active) {
          setError(true)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadHeroes()

    return () => {
      active = false
    }
  }, [])

  const filteredHeroes = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return masteryTiers
      .filter((tier) => selectedTier === 'all' || tier.id === selectedTier)
      .flatMap((tier) =>
        tier.heroes
          .filter((hero) =>
            hero.toLowerCase().includes(normalizedSearch),
          )
          .map((hero) => ({
            name: hero,
            tier: tier.label,
          })),
      )
  }, [search, selectedTier])

  return (
    <main className="min-h-screen bg-brand-black text-white">
      <HeroesHeader />

      <div className="mx-auto max-w-7xl space-y-24 px-6 py-16 lg:px-10 lg:py-24">
        <MainHeroes images={images} />

        <section className="space-y-8">
          <div>
            <span className="text-[10px] font-bold tracking-[3px] text-brand-red-light">
              COMPLETE PLAYER POOL
            </span>

            <h2 className="mt-2 font-heading text-3xl font-black uppercase sm:text-4xl">
              MINHA <span className="text-brand-red">POOL.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500">
              Todos os heróis que fazem parte das minhas opções de jogo,
              organizados de acordo com meu nível de domínio.
            </p>
          </div>

          <HeroFilters
            search={search}
            onSearchChange={setSearch}
            selectedTier={selectedTier}
            onTierChange={setSelectedTier}
          />

          {loading ? (
            <div className="flex min-h-48 flex-col items-center justify-center gap-4 text-neutral-500">
              <LoaderCircle size={28} className="animate-spin text-brand-red" />
              <span className="text-[10px] font-bold tracking-[3px]">
                CARREGANDO HERO POOL...
              </span>
            </div>
          ) : error ? (
            <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-neutral-400">
              <AlertCircle size={20} className="shrink-0 text-brand-red" />
              Não foi possível carregar os dados da API. Os nomes dos heróis
              continuam disponíveis, mas algumas imagens podem não aparecer.
            </div>
          ) : null}

          {!loading && filteredHeroes.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">
              Nenhum herói encontrado.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredHeroes.map((hero) => (
                <HeroCard
                  key={hero.name}
                  name={hero.name}
                  image={images[hero.name]}
                  label={hero.tier}
                />
              ))}
            </div>
          )}
        </section>

        <MasteryTierList images={images} />

        <MetaTierList images={images} />

        <section className="border-t border-white/10 pt-8">
          <p className="text-[9px] leading-5 tracking-wide text-neutral-600">
            Dados e imagens de heróis: MLBBDex e Mobile Legends Wiki.
            Conteúdo de terceiros pertencente aos respectivos titulares.
            Tier lists e classificações pessoais: BL4TBOY.
          </p>

          <a
            href="https://mlbbdex.com/pt"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[10px] font-bold tracking-widest text-neutral-400 transition-colors hover:text-brand-red-light"
          >
            FONTE DOS DADOS · MLBBDex
          </a>
        </section>
      </div>
    </main>
  )
}
