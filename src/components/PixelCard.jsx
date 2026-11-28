import PixelIcon from './PixelIcon'
import { accentBg } from '../lib/colors'

/**
 * Panel with a soft accent header strip, like a sub-window inside a window.
 * Pass `title` to render the header; omit it for a plain card.
 */
export default function PixelCard({
  as: Tag = 'div',
  title,
  icon,
  color = 'lavender',
  headerRight,
  titleId,
  className = '',
  bodyClassName = 'p-4 sm:p-5',
  children,
  ...rest
}) {
  return (
    <Tag
      className={`flex flex-col overflow-hidden rounded-[8px] border-[1.5px] border-ink bg-surface shadow-pixel-sm ${className}`}
      {...rest}
    >
      {title && (
        <div className={`flex min-h-9 items-center gap-2 border-b-[1.5px] border-ink px-3 py-1.5 ${accentBg(color)}`}>
          {icon && <PixelIcon name={icon} size={14} />}
          <h3 id={titleId} className="font-mono text-[12px] font-semibold tracking-[0.06em] uppercase">{title}</h3>
          {headerRight && <div className="ml-auto flex items-center gap-1.5">{headerRight}</div>}
        </div>
      )}
      <div className={`flex-1 ${bodyClassName}`}>{children}</div>
    </Tag>
  )
}
