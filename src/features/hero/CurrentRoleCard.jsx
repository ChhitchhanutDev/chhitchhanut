import { PixelCard } from '../../components'
import { formatPeriod, isCurrent, progressThrough } from '../../lib/dates'
import experience from '../../data/experience.json'

/** Shows the ongoing job (if any) with a progress bar toward its end date. */
export default function CurrentRoleCard() {
  const role = experience.work.find((w) => isCurrent(w))
  if (!role) return null
  const progress = progressThrough(role)
  const progressLabel = /intern/i.test(role.role) ? 'Internship progress' : 'Progress'

  return (
    <PixelCard title="Currently" icon="briefcase" color="butter" className="lg:col-span-4">
      <p className="font-display text-lg leading-tight font-semibold">{role.role}</p>
      <p className="text-sm font-semibold text-ink-soft">
        {role.org} · {formatPeriod(role)}
      </p>
      {progress !== null && (
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-sm font-bold">
            <span>{progressLabel}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-5 rounded-[6px] border-2 border-ink bg-cream p-[2px]"
          >
            <div
              className="h-full rounded-[3px] bg-[repeating-linear-gradient(90deg,var(--color-gold)_0_8px,var(--color-butter)_8px_10px)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      <a
        href="#experience"
        className="mt-4 inline-block text-sm font-bold underline decoration-2 underline-offset-4 hover:bg-butter"
      >
        See experience ▸
      </a>
    </PixelCard>
  )
}
