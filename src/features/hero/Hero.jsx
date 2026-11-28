import { PixelScene } from '../../components'
import { headingId } from '../../config/sections'
import { assetUrl } from '../../lib/assets'
import profile from '../../data/profile.json'
import HeroIntro from './HeroIntro'
import ProfileCard from './ProfileCard'
import CurrentRoleCard from './CurrentRoleCard'
import StatsRow from './StatsRow'
import SocialLinks from './SocialLinks'

export default function Hero({ id }) {
  return (
    <section id={id} aria-labelledby={headingId(id)} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Pixel scene + intro */}
      <div className="overflow-hidden rounded-[12px] border-2 border-ink bg-surface shadow-pixel lg:col-span-8 lg:row-span-2">
        <div className="relative h-52 sm:h-72">
          <div className="absolute inset-0">
            <PixelScene className="h-full" />
          </div>
          <img
            src={assetUrl(profile.avatar)}
            alt={`Pixel-art avatar of ${profile.name}`}
            width="96"
            height="96"
            className="pixelated animate-bob absolute bottom-[6%] left-[8%] size-20 rounded-[10px] border-2 border-ink shadow-pixel sm:size-24"
          />
          <span className="absolute top-3 left-3 rounded-[8px] border-2 border-ink bg-surface/90 px-2.5 py-1 text-sm font-bold">
            <span aria-hidden>📍 </span>
            {profile.location}
          </span>
        </div>
        <HeroIntro titleId={headingId(id)} />
      </div>

      <ProfileCard />
      <CurrentRoleCard />
      <StatsRow />
      <SocialLinks />
    </section>
  )
}
