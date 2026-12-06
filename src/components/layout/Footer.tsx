
import { Link } from 'react-router-dom'
import { player } from '../../data/player'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <Link
          to="/"
          className="font-heading text-2xl font-black tracking-widest"
        >
          BL4T<span className="text-brand-red">BOY.</span>
        </Link>

        <p className="text-center text-[9px] tracking-[2px] text-neutral-600">
          PLAYER PORTFOLIO · TROWN GAMING
        </p>

        <div className="flex gap-6">
          {player.socials.instagram && (
            <a
              href={player.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-bold tracking-widest text-neutral-500 transition hover:text-brand-red"
            >
              INSTAGRAM
            </a>
          )}

          {player.socials.youtube && (
            <a
              href={player.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-bold tracking-widest text-neutral-500 transition hover:text-brand-red"
            >
              YOUTUBE
            </a>
          )}
        </div>
      </div>

      <p className="mt-7 text-center text-[9px] text-neutral-700">
        © {new Date().getFullYear()} BL4TBOY. ALL RIGHTS RESERVED.
      </p>
    </footer>
  )
}
