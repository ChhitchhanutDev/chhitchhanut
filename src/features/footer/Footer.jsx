import { PixelButton, PixelIcon, SmartLink } from '../../components'
import profile from '../../data/profile.json'

/** Olive dock along the bottom of the page: copyright, socials and back-to-top. */
export default function Footer() {
  return (
    <footer className="mt-24 border-t-[1.5px] border-ink bg-olive">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6">
        <p className="font-mono text-[13px] text-cream">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-2">
          {profile.socials?.map((s) => (
            <SmartLink
              key={s.label}
              href={s.url}
              title={s.label}
              className="pixel-press grid size-10 place-items-center rounded-[6px] border-[1.5px] border-ink bg-surface hover:bg-folder"
            >
              <PixelIcon name={s.icon} size={18} />
              <span className="sr-only">{s.label}</span>
            </SmartLink>
          ))}
          <span aria-hidden className="mx-1 h-8 w-px bg-ink/40" />
          <PixelButton href="#home" size="sm" color="folder" className="font-mono !font-medium">
            ▲ Back to top
          </PixelButton>
        </div>
      </div>
    </footer>
  )
}
