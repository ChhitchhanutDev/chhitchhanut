import { PixelButton } from '../../components'
import { useTypewriter } from '../../hooks/useTypewriter'
import { assetUrl } from '../../lib/assets'
import profile from '../../data/profile.json'

const CV_URL = assetUrl(profile.cvFile)

export default function HeroIntro({ titleId }) {
  const [typed, done] = useTypewriter(profile.tagline)

  return (
    <div className="relative border-t-[1.5px] border-ink bg-surface px-5 pt-8 pb-6 sm:px-8">
      {/* name tag */}
      <span className="absolute -top-3.5 left-5 rounded-[4px] border-[1.5px] border-ink bg-lavender px-2 py-0.5 font-mono text-[13px] font-medium shadow-pixel-sm sm:left-8">
        {profile.name}
      </span>

      <h1 id={titleId} className="text-3xl leading-[1.1] font-semibold sm:text-5xl">
        Hi, I'm {profile.shortName ?? profile.name.split(' ')[0]}!
        <br />
        <span className="relative inline-block">
          <span className="relative z-10">{profile.title}</span>
          <span aria-hidden className="absolute inset-x-0 bottom-[0.1em] h-[0.32em] bg-folder" />
        </span>
      </h1>

      <p className="mt-4 min-h-[3.2em] max-w-2xl font-mono text-[14px] leading-relaxed text-ink-soft sm:text-[15px]">
        <span className="sr-only">{profile.tagline}</span>
        <span aria-hidden>
          <span className="text-terracotta">&gt; </span>
          {typed}
          <span className={`ml-0.5 ${done ? 'animate-blink' : ''}`}>▌</span>
        </span>
      </p>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <PixelButton href="#projects" color="olive" icon="code">
          View Projects
        </PixelButton>
        {CV_URL && (
          <PixelButton href={CV_URL} download={profile.cvDownloadName ?? true} color="folder" icon="download">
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
