import { accentBg } from '../../lib/colors'
import profile from '../../data/profile.json'

const STAT_COLORS = ['lavender', 'mint', 'peach']

export default function StatsRow() {
  if (!profile.stats?.length) return null
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-8">
      {profile.stats.map((s, i) => (
        <div key={s.label} className="rounded-[8px] border-[1.5px] border-ink bg-cream px-3 py-3 text-left shadow-pixel-sm sm:px-4">
          <div className={`mb-2 h-1.5 w-8 rounded-full border border-ink ${accentBg(STAT_COLORS[i % STAT_COLORS.length])}`} />
          <p className="text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{s.value}</p>
          <p className="eyebrow">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
