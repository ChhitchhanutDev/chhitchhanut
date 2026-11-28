import { TitleBar } from '../../components'
import { SECTIONS, filePath, headingId } from '../../config/sections'
import { gridStyle } from '../../lib/colors'
import profile from '../../data/profile.json'
import HeroIntro from './HeroIntro'
import ProfileCard from './ProfileCard'
import CurrentRoleCard from './CurrentRoleCard'
import StatsRow from './StatsRow'
import SocialLinks from './SocialLinks'

const SHORTCUTS = SECTIONS.filter((s) => s.id !== 'home')

/** Small desktop-style folder glyph. */
function FolderIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 52 52" aria-hidden className={`shrink-0 ${className}`} fill="none" strokeWidth="1.5" strokeLinejoin="round">
      <path className="fill-folder-dark stroke-ink" d="M5.75 12.75a2 2 0 0 1 2-2h11.5l4 4.5h21a2 2 0 0 1 2 2v24h-40.5z" />
      <path className="fill-surface stroke-ink" d="M10.25 16.75h31.5v6h-31.5z" />
      <path className="fill-folder stroke-ink" d="M5.75 20.75h40.5v18.5a2 2 0 0 1-2 2H7.75a2 2 0 0 1-2-2z" />
      <path className="stroke-ink" d="M10.5 25.25h9" opacity="0.45" strokeLinecap="round" />
    </svg>
  )
}

export default function Hero({ id }) {
  return (
    <section id={id} aria-labelledby={headingId(id)} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Intro, framed as an OS window */}
      <div className="overflow-hidden rounded-[8px] border-[1.5px] border-ink bg-surface shadow-window lg:col-span-8 lg:row-span-2">
        <TitleBar path={filePath('home')} />
        <div className="relative h-20 sm:h-56" style={gridStyle('mint', 24)}>
          <nav aria-label="Section shortcuts" className="absolute inset-x-6 bottom-7 hidden sm:block">
            <ul className="flex gap-1">
              {SHORTCUTS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex flex-col items-center gap-1 rounded-[6px] px-1 py-1.5 text-center transition-colors hover:bg-ink/[0.06] w-28"
                  >
                    <FolderIcon className="size-12 transition-transform duration-150 group-hover:-translate-y-0.5" />
                    <span className="max-w-full truncate rounded-[3px] px-1 font-mono text-[12px] font-medium group-hover:bg-folder/80">
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="absolute top-3 right-3 rounded-[4px] border-[1.5px] border-ink bg-surface px-2 py-0.5 font-mono text-[12px] font-medium">
            <span aria-hidden className="text-terracotta">◉ </span>
            {profile.location}
          </span>
        </div>
        <HeroIntro titleId={headingId(id)} />
      </div>

      <ProfileCard />
      <CurrentRoleCard />
      <StatsRow />
      <SocialLinks />
    </section>
  )
}
