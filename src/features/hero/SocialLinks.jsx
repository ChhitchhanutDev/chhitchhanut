import { PixelIcon, SmartLink } from '../../components'
import profile from '../../data/profile.json'

export default function SocialLinks() {
  if (!profile.socials?.length) return null
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 rounded-[12px] border-2 border-ink bg-surface p-3 shadow-pixel lg:col-span-4">
      {profile.socials.map((s) => (
        <SmartLink
          key={s.label}
          href={s.url}
          title={s.label}
          className="pixel-press grid size-12 place-items-center rounded-[10px] border-2 border-ink bg-cream"
        >
          <PixelIcon name={s.icon} size={20} />
          <span className="sr-only">{s.label}</span>
        </SmartLink>
      ))}
    </div>
  )
}
