import { PixelIcon, SmartLink } from '../../components'
import profile from '../../data/profile.json'

/** Olive dock of square social buttons. */
export default function SocialLinks() {
  if (!profile.socials?.length) return null
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-[8px] border-[1.5px] border-ink bg-olive p-3 shadow-pixel lg:col-span-4">
      {profile.socials.map((s) => (
        <SmartLink
          key={s.label}
          href={s.url}
          title={s.label}
          className="pixel-press grid size-11 place-items-center rounded-[6px] border-[1.5px] border-ink bg-surface hover:bg-folder"
        >
          <PixelIcon name={s.icon} size={20} />
          <span className="sr-only">{s.label}</span>
        </SmartLink>
      ))}
    </div>
  )
}
