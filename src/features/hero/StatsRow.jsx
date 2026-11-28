import { accentBg } from '../../lib/colors'
import profile from '../../data/profile.json'

const STAT_COLORS = ['lavender', 'mint', 'peach']

export default function StatsRow() {
  if (!profile.stats?.length) return null
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-8">
      {profile.stats.map((s, i) => (
        <div key={s.label} className="rounded-[12px] border-2 border-ink bg-surface p-3 text-center shadow-pixel sm:p-4">
          <div className={`mx-auto mb-2 h-2 w-10 rounded-full border-2 border-ink ${accentBg(STAT_COLORS[i % STAT_COLORS.length])}`} />
          <p className="font-display text-2xl font-bold sm:text-3xl">{s.value}</p>
          <p className="text-sm font-bold text-ink-soft">{s.label}</p>
        </div>
      ))}
    </div>
  )
}
