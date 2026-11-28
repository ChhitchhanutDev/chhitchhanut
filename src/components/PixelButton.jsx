import PixelIcon from './PixelIcon'
import SmartLink from './SmartLink'
import { accentBg, isDarkAccent } from '../lib/colors'

const SIZES = {
  xs: { text: 'px-2.5 py-1 text-[13px] gap-1.5 rounded-[5px]', square: 'size-8 rounded-[5px]', icon: 12 },
  sm: { text: 'px-3 py-1.5 text-sm gap-1.5 rounded-[6px]', square: 'size-10 rounded-[6px]', icon: 14 },
  md: { text: 'px-4 py-2 text-[15px] gap-2 rounded-[6px]', square: 'size-11 rounded-[6px]', icon: 15 },
  lg: { text: 'px-5 py-2.5 text-base gap-2.5 rounded-[6px]', square: 'size-12 rounded-[6px]', icon: 18 },
}

/**
 * Tactile bordered button. Renders a link when `href` is set, otherwise a <button>.
 * - `color`: an accent name; "olive" and "ink" are the dark primary styles.
 * - `iconOnly`: square button showing just `icon`; give it an `aria-label`.
 * - `active`: pressed-in look, e.g. for the selected filter.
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
  className = '',
  children,
  ...rest
}) {
  const dark = isDarkAccent(color)
  const s = SIZES[size] ?? SIZES.md
  const classes = [
    'pixel-press inline-flex shrink-0 items-center justify-center border-[1.5px] border-ink font-display font-semibold whitespace-nowrap select-none cursor-pointer',
    'disabled:pointer-events-none disabled:opacity-50',
    iconOnly ? `grid place-items-center ${s.square}` : s.text,
    `${accentBg(color)} ${dark ? 'text-cream hover:brightness-110' : 'text-ink hover:brightness-[0.97]'}`,
    active ? 'translate-x-px translate-y-px !shadow-none' : '',
    className,
  ].join(' ')

  const iconColors = dark ? { k: '#FAF8F0' } : undefined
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
