import PixelIcon from './PixelIcon'
import { accentBg } from '../lib/colors'
import { headingId } from '../config/sections'

/**
 * "Stage" banner: numbered pixel block + title, with a dashed trail to the right.
 * Pass the section `id` so the <h2> gets a matching `${id}-title` id.
 */
export default function SectionHeading({ id, stage, eyebrow, title, icon, color = 'butter', children }) {
  return (
    <header className="mb-8 sm:mb-10">
      <div className="flex items-center gap-4">
        {stage && (
          <span
            className={`grid size-14 shrink-0 place-items-center rounded-[10px] border-2 border-ink font-display text-2xl font-bold shadow-pixel sm:size-16 sm:text-3xl ${accentBg(color)}`}
            aria-hidden
          >
            {stage}
          </span>
        )}
        <div className="min-w-0">
          {eyebrow && (
            <p className="eyebrow flex items-center gap-2">
              {icon && <PixelIcon name={icon} size={14} />}
              {eyebrow}
            </p>
          )}
          <h2 id={id ? headingId(id) : undefined} className="font-display text-3xl leading-tight font-bold sm:text-4xl">
            {title}
          </h2>
        </div>
        <span aria-hidden className="ml-2 hidden h-0 flex-1 border-t-4 border-dotted border-ink/25 sm:block" />
      </div>
      {children && <p className="mt-3 max-w-2xl text-ink-soft sm:ml-20">{children}</p>}
    </header>
  )
}
