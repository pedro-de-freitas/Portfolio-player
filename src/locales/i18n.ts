
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  pt: {
    translation: {
      home: 'INÍCIO',
      player: 'JOGADOR',
      heroes: 'POOL DE HERÓIS',
      highlights: 'DESTAQUES',
      contact: 'CONTATO',
      competing: 'COMPETINDO POR',

      hero: {
        eyebrow: 'MOBILE LEGENDS: BANG BANG · BRASIL',
        title: 'FEITO PARA',
        highlight: 'A GLÓRIA.',
        description: 'Disciplina. Adaptação. Precisão.',
        description2: 'O jogo é decidido antes da luta final.',
        explore: 'CONHECER JOGADOR',
        watch: 'VER DESTAQUES',
        caption: 'CONSTRUA SEU LEGADO',
        profile: 'PERFIL DO JOGADOR',
        role: 'ESPECIALISTA EM MID LANE',
      },

      overview: {
        eyebrow: 'PERFIL DO JOGADOR',
        title: 'ALÉM DO JOGO',
        description: 'Conheça meu perfil competitivo, minha função e minha identidade dentro do cenário de Mobile Legends.',
        role: 'FUNÇÃO PRINCIPAL',
        roleValue: 'MID LANER',
        game: 'MODALIDADE',
        organization: 'ORGANIZAÇÃO ATUAL',
        region: 'REGIÃO COMPETITIVA',
        regionValue: 'BRASIL',
        status: 'JOGADOR DE MOBILE LEGENDS',
        active: 'JOGADOR ATIVO',
        discover: 'CONHECER JOGADOR',
      },

      team: {
        eyebrow: 'MINHA ORGANIZAÇÃO',
        label: 'COMPETINDO POR',
        description: 'Representando a Trown Gaming no cenário competitivo de Mobile Legends: Bang Bang.',
        cta: 'VER PERFIL',
      },

      footer: {
        description: 'PORTFÓLIO DE JOGADOR · TROWN GAMING',
        rights: 'TODOS OS DIREITOS RESERVADOS.',
      },
    },
  },

  en: {
    translation: {
      home: 'HOME',
      player: 'PLAYER',
      heroes: 'HERO POOL',
      highlights: 'HIGHLIGHTS',
      contact: 'CONTACT',
      competing: 'COMPETING FOR',

      hero: {
        eyebrow: 'MOBILE LEGENDS: BANG BANG · BRAZIL',
        title: 'BUILT FOR',
        highlight: 'GLORY.',
        description: 'Discipline. Adaptation. Precision.',
        description2: 'The game is decided before the final fight.',
        explore: 'EXPLORE PLAYER',
        watch: 'WATCH HIGHLIGHTS',
        caption: 'CROWN YOUR LEGACY',
        profile: 'PLAYER PROFILE',
        role: 'MID LANE SPECIALIST',
      },

      overview: {
        eyebrow: 'PLAYER PROFILE',
        title: 'BEYOND THE GAME',
        description: 'Discover my competitive profile, role and identity in the Mobile Legends scene.',
        role: 'MAIN ROLE',
        roleValue: 'MID LANER',
        game: 'GAME',
        organization: 'CURRENT ORGANIZATION',
        region: 'COMPETITIVE REGION',
        regionValue: 'BRAZIL',
        status: 'MOBILE LEGENDS PLAYER',
        active: 'ACTIVE PLAYER',
        discover: 'MEET THE PLAYER',
      },

      team: {
        eyebrow: 'MY ORGANIZATION',
        label: 'COMPETING FOR',
        description: 'Representing Trown Gaming in the Mobile Legends: Bang Bang competitive scene.',
        cta: 'VIEW PROFILE',
      },

      footer: {
        description: 'PLAYER PORTFOLIO · TROWN GAMING',
        rights: 'ALL RIGHTS RESERVED.',
      },
    },
  },

  es: {
    translation: {
      home: 'INICIO',
      player: 'JUGADOR',
      heroes: 'POOL DE HÉROES',
      highlights: 'DESTACADOS',
      contact: 'CONTACTO',
      competing: 'COMPITIENDO POR',

      hero: {
        eyebrow: 'MOBILE LEGENDS: BANG BANG · BRASIL',
        title: 'NACIDO PARA',
        highlight: 'LA GLORIA.',
        description: 'Disciplina. Adaptación. Precisión.',
        description2: 'El juego se decide antes de la pelea final.',
        explore: 'CONOCER JUGADOR',
        watch: 'VER DESTACADOS',
        caption: 'CONSTRUYE TU LEGADO',
        profile: 'PERFIL DEL JUGADOR',
        role: 'ESPECIALISTA EN MID LANE',
      },

      overview: {
        eyebrow: 'PERFIL DEL JUGADOR',
        title: 'MÁS ALLÁ DEL JUEGO',
        description: 'Conoce mi perfil competitivo, mi posición y mi identidad en la escena de Mobile Legends.',
        role: 'ROL PRINCIPAL',
        roleValue: 'MID LANER',
        game: 'JUEGO',
        organization: 'ORGANIZACIÓN ACTUAL',
        region: 'REGIÓN COMPETITIVA',
        regionValue: 'BRASIL',
        status: 'JUGADOR DE MOBILE LEGENDS',
        active: 'JUGADOR ACTIVO',
        discover: 'CONOCER JUGADOR',
      },

      team: {
        eyebrow: 'MI ORGANIZACIÓN',
        label: 'COMPITIENDO POR',
        description: 'Representando a Trown Gaming en la escena competitiva de Mobile Legends: Bang Bang.',
        cta: 'VER PERFIL',
      },

      footer: {
        description: 'PORTAFOLIO DE JUGADOR · TROWN GAMING',
        rights: 'TODOS LOS DERECHOS RESERVADOS.',
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
