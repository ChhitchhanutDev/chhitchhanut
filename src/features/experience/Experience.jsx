import { PixelBadge, PixelCard, PixelIcon, SectionHeading } from '../../components'
import { headingId } from '../../config/sections'
import { accentBg } from '../../lib/colors'
import { formatPeriod, isCurrent, startYear } from '../../lib/dates'
import data from '../../data/experience.json'

const KIND = {
  work: { label: 'Work', color: 'mint', icon: 'briefcase' },
  education: { label: 'Education', color: 'sky', icon: 'cap' },
}

// Most recent first; ongoing entries win ties. Everything is derived from start/end dates.
const ENTRIES = [
  ...data.work.map((e) => ({ ...e, kind: 'work' })),
  ...data.education.map((e) => ({ ...e, kind: 'education' })),
]
  .map((e) => ({ ...e, year: startYear(e), current: isCurrent(e), period: formatPeriod(e) }))
  .sort((a, b) => b.year - a.year || Number(b.current) - Number(a.current))

const START_YEAR = Math.min(...ENTRIES.map((e) => e.year))

/** Dashed timeline rail running down the middle (left on mobile). */
function Road() {
  return (
    <span
      aria-hidden
      className="absolute top-0 bottom-0 left-[22px] w-0 border-l-[1.5px] border-dashed border-ink/45 md:left-1/2"
    />
  )
}

function Marker({ children, color = 'surface', className = '' }) {
  return (
    <span
      className={`relative z-10 grid size-11 place-items-center rounded-[8px] border-[1.5px] border-ink shadow-pixel-sm ${accentBg(color)} ${className}`}
    >
      {children}
    </span>
  )
}

/** Start / end marker that sits exactly on the timeline track. */
function Milestone({ color, icon, label, className = '' }) {
  return (
    <div className={`relative grid grid-cols-[44px_1fr] items-center gap-4 md:grid-cols-[1fr_44px_1fr] md:gap-8 ${className}`}>
      <div className="flex justify-center md:col-start-2">
        <Marker color={color}>
          <PixelIcon name={icon} size={18} />
        </Marker>
      </div>
      <span className="justify-self-start rounded-[4px] border-[1.5px] border-ink bg-surface px-2.5 py-1 font-mono text-[13px] font-medium shadow-pixel-sm md:col-start-3">
        {label}
      </span>
    </div>
  )
}

function EntryCard({ entry }) {
  const kind = KIND[entry.kind]
  return (
    <PixelCard title={kind.label} icon={kind.icon} color={kind.color} headerRight={<PixelBadge color="surface">{entry.period}</PixelBadge>}>
      <h3 className="text-xl leading-tight font-semibold">{entry.role}</h3>
      <p className="mt-1 font-medium text-ink-soft">
        {entry.org} · <span className="font-normal">{entry.location}</span>
      </p>
      {entry.current && (
        <PixelBadge color="folder" className="mt-2">
          ● Ongoing
        </PixelBadge>
      )}
      <p className="mt-3">{entry.summary}</p>
      {entry.highlights?.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {entry.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-[15px]">
              <span aria-hidden className="mt-[1px] shrink-0">
                <span className="font-mono text-terracotta">▸</span>
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}
    </PixelCard>
  )
}

export default function Experience({ id, stage }) {
  return (
    <section id={id} aria-labelledby={headingId(id)}>
      <SectionHeading id={id} stage={stage} color="mint" eyebrow="Experience" title="Experience & Education">
        My work and studies so far, most recent first.
      </SectionHeading>

      <div className="relative">
        <Road />

        <Milestone className="mb-8" color="peach" icon="star" label={`Today · ${new Date().getFullYear()}`} />

        <ol className="space-y-10">
          {ENTRIES.map((entry, i) => {
            const left = i % 2 === 0
            const kind = KIND[entry.kind]
            return (
              <li
                key={`${entry.org}-${entry.role}`}
                className="relative grid grid-cols-[44px_1fr] gap-4 md:grid-cols-[1fr_44px_1fr] md:gap-8"
              >
                {/* checkpoint */}
                <div className="flex justify-center pt-2 md:col-start-2 md:row-start-1">
                  <Marker color={kind.color}>
                    <PixelIcon name={kind.icon} size={18} />
                  </Marker>
                </div>

                {/* card */}
                <div className={`min-w-0 md:row-start-1 ${left ? 'md:col-start-1' : 'md:col-start-3'}`}>
                  <EntryCard entry={entry} />
                </div>

                {/* big year sign on the empty side (desktop) */}
                <div
                  aria-hidden
                  className={`hidden items-start pt-1 md:row-start-1 md:flex ${
                    left ? 'md:col-start-3 justify-start' : 'md:col-start-1 justify-end'
                  }`}
                >
                  <span className="rounded-[6px] border-[1.5px] border-ink bg-surface px-3 py-1.5 font-mono text-3xl font-semibold tracking-tight shadow-pixel">
                    {entry.year}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Start */}
        <Milestone className="mt-10" color="folder" icon="home" label={`Started · ${START_YEAR}`} />
      </div>
    </section>
  )
}
