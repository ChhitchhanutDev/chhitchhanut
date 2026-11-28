import { PixelButton } from '../../components'
import { useTypewriter } from '../../hooks/useTypewriter'
import { assetUrl } from '../../lib/assets'
import profile from '../../data/profile.json'

const CV_URL = assetUrl(profile.cvFile)

export default function HeroIntro({ titleId }) {
  const [typed, done] = useTypewriter(profile.tagline)

  return (
    <div className="relative border-t-2 border-ink bg-surface px-5 pt-8 pb-6 sm:px-8">
      {/* name tag */}
      <span className="absolute -top-4 left-5 rounded-[8px] border-2 border-ink bg-lavender px-3 py-0.5 font-display text-base font-semibold shadow-pixel-sm sm:left-8">
        {profile.name}
      </span>

      <h1 id={titleId} className="font-display text-3xl leading-tight font-bold sm:text-5xl">
        Hi, I'm {profile.shortName ?? profile.name.split(' ')[0]}!
        <br />
        <span className="relative inline-block">
          <span className="relative z-10">{profile.title}</span>
          <span aria-hidden className="absolute inset-x-0 bottom-1 h-3 bg-butter" />
        </span>
      </h1>

      <p className="mt-4 min-h-[3.5em] max-w-2xl text-lg text-ink-soft sm:text-xl">
        <span className="sr-only">{profile.tagline}</span>
        <span aria-hidden>
          {typed}
          <span className={`ml-0.5 ${done ? 'animate-blink' : ''}`}>▌</span>
        </span>
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <PixelButton href="#projects" color="ink" icon="code">
          View Projects
        </PixelButton>
        {CV_URL && (
          <PixelButton href={CV_URL} download={profile.cvDownloadName ?? true} color="butter" icon="download">
            Download CV
          </PixelButton>
        )}
        <PixelButton href="#contact" color="peach" icon="mail">
          Say Hello
        </PixelButton>
      </div>
    </div>
  )
}
