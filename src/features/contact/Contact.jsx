import { PixelIcon, SectionHeading, SmartLink } from '../../components'
import { headingId } from '../../config/sections'
import { assetUrl } from '../../lib/assets'
import { accentBg, checkerStyle } from '../../lib/colors'
import profile from '../../data/profile.json'

// Email and Telegram get dedicated rows above, so they're flagged out of the grid in profile.json.
const SOCIALS = profile.socials.filter((s) => s.showInContact !== false)
const prettyUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function ContactRow({ href, icon, label, value, color = 'surface' }) {
  return (
    <SmartLink
      href={href}
      className={`pixel-press flex items-center gap-3 rounded-[10px] border-2 border-ink px-4 py-3 ${accentBg(color)}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-[8px] border-2 border-ink bg-cream">
        <PixelIcon name={icon} size={18} />
      </span>
      <span className="min-w-0">
        <span className="eyebrow block">{label}</span>
        <span className="block truncate font-bold">{value}</span>
      </span>
      <span aria-hidden className="ml-auto font-display text-lg">
        ▸
      </span>
    </SmartLink>
  )
}

export default function Contact({ id, stage }) {
  return (
    <section id={id} aria-labelledby={headingId(id)}>
      <SectionHeading id={id} stage={stage} color="sky" eyebrow="Contact" title="Let's Work Together">
        I'm open to opportunities and real-world projects where I can contribute and grow.
      </SectionHeading>

      <div className="grid overflow-hidden rounded-[12px] border-2 border-ink bg-surface shadow-pixel-lg md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Speech bubble + avatar */}
        <div
          className="flex flex-col items-center justify-center gap-5 border-b-2 border-ink p-8 text-center md:border-r-2 md:border-b-0"
          style={checkerStyle('sky', 20)}
        >
          <div className="relative rounded-[12px] border-2 border-ink bg-surface px-5 py-4 shadow-pixel-sm">
            <p className="font-display text-2xl leading-snug font-bold">Got a project? Let's talk!</p>
            <p className="mt-1 text-ink-soft">I usually reply on email or Telegram.</p>
            <span
              aria-hidden
              className="absolute -bottom-[9px] left-1/2 size-4 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-ink bg-surface"
            />
          </div>
          <img
            src={assetUrl(profile.avatar)}
            alt=""
            width="128"
            height="128"
            className="pixelated animate-bob size-28 rounded-[12px] border-2 border-ink shadow-pixel sm:size-32"
          />
        </div>

        {/* Ways to reach me */}
        <div className="flex flex-col gap-3 p-6 sm:p-8">
          <ContactRow href={`mailto:${profile.email}`} icon="mail" label="Email" value={profile.email} color="butter" />
          {profile.phone && (
            <ContactRow
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              icon="phone"
              label="Phone · Telegram"
              value={profile.phone}
            />
          )}
          <div className={`mt-1 grid gap-3 ${SOCIALS.length > 1 ? 'sm:grid-cols-2' : ''}`}>
            {SOCIALS.map((s) => (
              <ContactRow
                key={s.label}
                href={s.url}
                icon={s.icon}
                label={s.label}
                value={prettyUrl(s.url)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
