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
      <p className="text-lg leading-tight font-semibold">{role.role}</p>
      <p className="text-sm font-semibold text-ink-soft">
        {role.org} · {formatPeriod(role)}
      </p>
      {progress !== null && (
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between font-mono text-[12px] font-medium">
            <span>{progressLabel}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-4 rounded-[4px] border-[1.5px] border-ink bg-cream p-[2px]"
          >
            <div
              className="h-full rounded-[2px] bg-[repeating-linear-gradient(90deg,var(--color-olive)_0_6px,var(--color-olive-muted)_6px_8px)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      <a
        href="#experience"
        className="mt-4 inline-block font-mono text-[12.5px] font-semibold underline decoration-[1.5px] underline-offset-4 hover:bg-folder"
      >
        See experience ▸
      </a>
    </PixelCard>
  )
}
