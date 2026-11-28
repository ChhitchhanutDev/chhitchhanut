import { PixelBadge, PixelButton, PixelCard, PixelIcon, SectionHeading, SmartLink } from '../../components'
import { headingId } from '../../config/sections'
import { assetUrl } from '../../lib/assets'
import { accentBg, gridStyle, TIER_COLORS } from '../../lib/colors'
import data from '../../data/credentials.json'

const CERTIFICATES = data.certificates ?? []
const ACHIEVEMENTS = data.achievements ?? []

/** Certificate thumbnail that opens the full PDF. */
function Preview({ item, className = '' }) {
  const preview = assetUrl(item.preview)
  const file = assetUrl(item.file)
  if (!preview) return null
  return (
    <SmartLink
      href={file ?? preview}
      newTab
      className={`group block overflow-hidden rounded-[8px] border-[1.5px] border-ink bg-surface shadow-pixel-sm transition-transform hover:-rotate-1 ${className}`}
      aria-label={`Open certificate: ${item.title} (opens in new tab)`}
    >
      <img src={preview} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
    </SmartLink>
  )
}

function Certificate({ s, large = false }) {
  const file = assetUrl(s.file)
  const hasPreview = Boolean(assetUrl(s.preview))
  return (
    <li className={`flex flex-col gap-4 rounded-[6px] border-[1.5px] border-ink bg-cream p-4 shadow-pixel-sm ${large ? '' : 'sm:flex-row'}`}>
      {hasPreview ? (
        <Preview item={s} className={`w-full shrink-0 self-start ${large ? 'aspect-video' : 'aspect-[4/3] sm:w-40'}`} />
      ) : (
        <span className={`grid aspect-[4/3] w-full shrink-0 self-start place-items-center rounded-[8px] border-[1.5px] border-ink sm:w-40 ${accentBg(s.color)}`}>
          <PixelIcon name="scroll" size={36} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className={`leading-snug font-semibold ${large ? 'text-lg sm:text-xl' : 'text-lg'}`}>{s.title}</h4>
        <p className="mt-1 font-mono text-[12px] font-medium text-ink-soft">{s.issuer}</p>
        {s.detail && <p className="text-sm text-ink-soft">{s.detail}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
          {s.date && <PixelBadge color="surface">{s.date}</PixelBadge>}
          {file && (
            <PixelButton href={file} newTab size="xs" color="folder" icon="scroll">
              View
            </PixelButton>
          )}
          {s.url && (
            <PixelButton href={s.url} size="xs" color="surface" icon="external">
              Verify
            </PixelButton>
          )}
        </div>
      </div>
    </li>
  )
}

function Achievement({ t }) {
  const file = assetUrl(t.file)
  return (
    <li className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span
          className="grid size-16 shrink-0 place-items-center rounded-full border-[1.5px] border-ink shadow-pixel-sm"
          style={gridStyle('butter', 10)}
        >
          <PixelIcon name="trophy" size={32} colors={{ y: TIER_COLORS[t.tier] }} title={`${t.tier} award`} />
        </span>
        <div className="min-w-0">
          <h4 className="text-lg leading-snug font-semibold">{t.title}</h4>
          <p className="font-mono text-[12px] font-medium text-ink-soft">
            {t.issuer && `${t.issuer} · `}
            {t.date}
          </p>
        </div>
      </div>
      <p className="text-[15px] text-ink-soft">{t.description}</p>
      {assetUrl(t.preview) && (
        <div className="flex items-end gap-4">
          <Preview item={t} className="aspect-[476/700] w-36 shrink-0 rotate-[-2deg]" />
          {file && (
            <PixelButton href={file} newTab size="xs" color="folder" icon="scroll">
              View certificate
            </PixelButton>
          )}
        </div>
      )}
    </li>
  )
}

export default function Credentials({ id, stage }) {
  const both = CERTIFICATES.length > 0 && ACHIEVEMENTS.length > 0

  return (
    <section id={id} aria-labelledby={headingId(id)}>
      <SectionHeading id={id} stage={stage} color="butter" eyebrow="Certificates" title="Certificates & Achievements">
        Courses I've completed and results I'm proud of. Click a certificate to see the original.
      </SectionHeading>

      {!CERTIFICATES.length && !ACHIEVEMENTS.length ? (
        <p className="rounded-[8px] border-[1.5px] border-dashed border-ink/40 p-6 text-center font-semibold text-ink-soft">
          New certificates coming soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {CERTIFICATES.length > 0 && (
            <PixelCard title="Certificates" icon="scroll" color="lavender" className={both ? 'md:col-span-7' : 'md:col-span-12'}>
              <ul className="space-y-4">
                {CERTIFICATES.map((s) => (
                  <Certificate key={s.title} s={s} large={CERTIFICATES.length === 1} />
                ))}
              </ul>
            </PixelCard>
          )}

          {ACHIEVEMENTS.length > 0 && (
            <PixelCard title="Achievements" icon="trophy" color="butter" className={both ? 'md:col-span-5' : 'md:col-span-12'}>
              <ul className="space-y-6">
                {ACHIEVEMENTS.map((t) => (
                  <Achievement key={t.title} t={t} />
                ))}
              </ul>
            </PixelCard>
          )}
        </div>
      )}
    </section>
  )
}
