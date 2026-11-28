import { PixelButton, PixelScene } from '../../components'
import profile from '../../data/profile.json'

export default function Footer() {
  return (
    <footer className="mt-24">
      {/* landscape strip */}
      <PixelScene className="h-28 border-t-2 border-ink sm:h-40" />
      <div className="border-t-2 border-ink bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
          <p className="font-bold">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <PixelButton href="#home" size="sm" color="butter" onDark>
            ▲ Back to top
          </PixelButton>
        </div>
      </div>
    </footer>
  )
}
