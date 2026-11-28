import PixelIcon from './PixelIcon'
import { accentBg } from '../lib/colors'
import { headingId } from '../config/sections'

/**
 * Section banner: numbered tab + mono eyebrow + title, with a dashed rule to the right.
 * Pass the section `id` so the <h2> gets a matching `${id}-title` id.
 */
export default function SectionHeading({ id, stage, eyebrow, title, icon, color = 'butter', children }) {
  return (
    <header className="mb-8 sm:mb-10">
      <div className="flex items-center gap-4">
        {stage && (
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-[8px] border-[1.5px] border-ink font-mono text-lg font-semibold shadow-pixel sm:size-14 sm:text-xl ${accentBg(color)}`}
            aria-hidden
          >
            {stage}
          </span>
        )}
        <div className="min-w-0">
          {eyebrow && (
            <p className="eyebrow mb-0.5 flex items-center gap-2">
              {icon && <PixelIcon name={icon} size={12} />}
              <span aria-hidden className="text-terracotta">~/</span>
              {eyebrow}
            </p>
          )}
          <h2 id={id ? headingId(id) : undefined} className="text-3xl leading-tight font-semibold sm:text-4xl">
            {title}
          </h2>
        </div>
        <span aria-hidden className="ml-2 hidden h-0 flex-1 border-t-[1.5px] border-dashed border-ink/30 sm:block" />
      </div>
      {children && <p className="mt-3 max-w-2xl text-ink-soft sm:ml-[4.5rem]">{children}</p>}
    </header>
  )
}
