import { PixelBadge, PixelCard } from '../../components'
import { assetUrl } from '../../lib/assets'
import profile from '../../data/profile.json'

function InfoRow({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="eyebrow pt-0.5">{label}</dt>
      <dd className="text-right text-sm font-semibold">{children}</dd>
    </div>
  )
}

export default function ProfileCard() {
  return (
    <PixelCard title="Profile" icon="user" color="sky" className="lg:col-span-4">
      <div className="flex items-center gap-4">
        <img
          src={assetUrl(profile.photo ?? profile.avatar)}
          alt={`Photo of ${profile.name}`}
          width="80"
          height="96"
          className={`h-24 w-20 shrink-0 rounded-[10px] border-2 border-ink object-cover object-top shadow-pixel-sm ${
            profile.photo ? '' : 'pixelated'
          }`}
        />
        <div className="min-w-0">
          <p className="font-display text-xl leading-tight font-bold">{profile.name}</p>
          <p className="text-sm font-semibold text-ink-soft">{profile.title}</p>
          {profile.subtitle && <p className="text-sm text-ink-soft">{profile.subtitle}</p>}
        </div>
      </div>
      <dl className="mt-4 space-y-2.5">
        <InfoRow label="Based in">{profile.location}</InfoRow>
        {profile.languages?.length > 0 && (
          <InfoRow label="Languages">{profile.languages.map((l) => l.name).join(', ')}</InfoRow>
        )}
        {profile.status && (
          <InfoRow label="Status">
            <PixelBadge color="mint">
              <span className="size-2 animate-blink rounded-full bg-ink" aria-hidden />
              {profile.status}
            </PixelBadge>
          </InfoRow>
        )}
      </dl>
    </PixelCard>
  )
}
