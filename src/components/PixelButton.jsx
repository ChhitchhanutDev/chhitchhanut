import PixelIcon from './PixelIcon'
import SmartLink from './SmartLink'
import { accentBg } from '../lib/colors'

const SIZES = {
  xs: { text: 'px-2.5 py-1 text-sm gap-1.5 rounded-[8px]', square: 'size-8 rounded-[8px]', icon: 12 },
  sm: { text: 'px-3 py-1.5 text-sm gap-1.5 rounded-[10px]', square: 'size-10 rounded-[8px]', icon: 14 },
  md: { text: 'px-4 py-2.5 text-base gap-2 rounded-[10px]', square: 'size-12 rounded-[10px]', icon: 16 },
  lg: { text: 'px-6 py-3 text-lg gap-2.5 rounded-[10px]', square: 'size-14 rounded-[10px]', icon: 20 },
}

/**
 * Tactile pixel button. Renders a link when `href` is set, otherwise a <button>.
 * - `color`: a pastel accent name, or "ink" for the dark primary style.
 * - `iconOnly`: square button showing just `icon`; give it an `aria-label`.
 * - `onDark`: cream border + shadow, for use on the dark footer.
 * - `newTab`: force a link to open in a new tab (external URLs already do).
 */
export default function PixelButton({
  href,
  newTab,
  color = 'butter',
  size = 'md',
  icon,
  iconRight,
  iconOnly = false,
  iconSize,
  active = false,
  onDark = false,
  className = '',
  children,
  ...rest
}) {
  const dark = color === 'ink'
  const s = SIZES[size] ?? SIZES.md
  const classes = [
    'pixel-press inline-flex shrink-0 items-center justify-center border-2 font-display font-semibold tracking-wide whitespace-nowrap select-none cursor-pointer',
    'disabled:pointer-events-none disabled:opacity-50',
    iconOnly ? `grid place-items-center ${s.square}` : s.text,
    dark ? 'bg-ink text-cream' : `${accentBg(color)} text-ink`,
    onDark ? 'border-cream shadow-pixel-light hover:shadow-pixel-light-sm active:shadow-none' : 'border-ink',
    active ? 'translate-x-[2px] translate-y-[2px] !shadow-pixel-sm' : '',
    className,
  ].join(' ')

  const iconColors = dark ? { k: '#FDFBF7' } : undefined
  const px = iconSize ?? s.icon
  const content = (
    <>
      {icon && <PixelIcon name={icon} size={px} colors={iconColors} />}
      {children != null && children !== false && <span>{children}</span>}
      {iconRight && <PixelIcon name={iconRight} size={px} colors={iconColors} />}
    </>
  )

  if (href) {
    return (
      <SmartLink href={href} newTab={newTab} className={classes} {...rest}>
        {content}
      </SmartLink>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
