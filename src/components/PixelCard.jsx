import PixelIcon from './PixelIcon'
import { accentBg } from '../lib/colors'

/**
 * Bento card with a pastel header bar.
 * Pass `title` to render the header; omit it for a plain card.
 */
export default function PixelCard({
  as: Tag = 'div',
  title,
  icon,
  color = 'lavender',
  headerRight,
  className = '',
  bodyClassName = 'p-5',
  children,
  ...rest
}) {
  return (
    <Tag
      className={`flex flex-col overflow-hidden rounded-[12px] border-2 border-ink bg-surface shadow-pixel ${className}`}
      {...rest}
    >
      {title && (
        <div className={`flex items-center gap-2 border-b-2 border-ink px-4 py-2 ${accentBg(color)}`}>
          {icon && <PixelIcon name={icon} size={18} />}
          <h3 className="font-display text-base font-semibold tracking-wide uppercase">{title}</h3>
          <div className="ml-auto flex items-center gap-1.5">
            {headerRight ?? (
              <span aria-hidden className="flex gap-1">
                <span className="size-2.5 rounded-[3px] border-2 border-ink bg-surface" />
                <span className="size-2.5 rounded-[3px] border-2 border-ink bg-surface" />
              </span>
            )}
          </div>
        </div>
      )}
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </Tag>
  )
}
