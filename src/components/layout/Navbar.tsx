
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import emblem from '../../assets/bl4t-logo.png'

const links = [
  { label: 'home', path: '/' },
  { label: 'player', path: '/player' },
  { label: 'heroes', path: '/heroes' },
  { label: 'highlights', path: '/highlights' },
  { label: 'contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { t, i18n } = useTranslation()

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language)
  }

  const getLinkClass = (isActive: boolean) =>
    `text-[10px] font-bold tracking-[2px] transition-colors ${
      isActive
        ? 'text-brand-red-light'
        : 'text-neutral-400 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-black/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3"
        >
          <img
            src={emblem}
            alt="BL4TBOY Emblem"
            className="h-12 w-10 object-contain"
          />

          <span className="font-heading text-2xl font-black tracking-widest">
            BL4T<span className="text-brand-red">BOY</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => getLinkClass(isActive)}
            >
              {t(link.label)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <div className="flex items-center gap-2 border-l border-white/15 pl-5">
            <Globe size={15} className="text-brand-silver" />

            <select
              value={i18n.resolvedLanguage?.split('-')[0] || 'en'}
              onChange={(event) => changeLanguage(event.target.value)}
              aria-label="Select language"
              className="cursor-pointer bg-transparent text-[10px] font-bold tracking-widest text-white outline-none"
            >
              <option value="pt" className="bg-brand-black">PT</option>
              <option value="en" className="bg-brand-black">EN</option>
              <option value="es" className="bg-brand-black">ES</option>
            </select>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-[9px] tracking-widest text-neutral-500">
              {t('competing')}
            </span>

            <strong className="text-xs tracking-wider">
              THROW GANING <span className="text-brand-red">TWG</span>
            </strong>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-brand-dark px-6 py-7 md:hidden">
          <nav className="flex flex-col gap-6">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => getLinkClass(isActive)}
              >
                {t(link.label)}
              </NavLink>
            ))}
          </nav>

          <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
            <Globe size={16} className="text-brand-silver" />

            {['pt', 'en', 'es'].map((language) => (
              <button
                key={language}
                onClick={() => changeLanguage(language)}
                className={`text-xs font-bold tracking-widest transition-colors ${
                  i18n.resolvedLanguage?.startsWith(language)
                    ? 'text-brand-red-light'
                    : 'text-neutral-500 hover:text-white'
                }`}
              >
                {language.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <span className="text-[9px] tracking-widest text-neutral-500">
              {t('competing')}
            </span>

            <p className="mt-1 text-xs font-bold tracking-wider">
              THROW GANING <span className="text-brand-red">TWG</span>
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
