import { BRAND_ICONS, TEXT_MARKS } from '../lib/brandIcons'

/** Renders an official technology logo by key (see lib/brandIcons.js). */
export default function BrandIcon({ name, size = 24, className = '' }) {
  const icon = BRAND_ICONS[name]
  if (icon) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={`#${icon.hex}`}
        className={`shrink-0 ${className}`}
        aria-label={icon.title}
      >
        <path d={icon.path} />
      </svg>
    )
  }
  const mark = TEXT_MARKS[name]
  if (mark) {
    return (
      <span
        className={`font-display leading-none font-bold ${className}`}
        style={{ color: mark.color, fontSize: size * 0.62 }}
        aria-label={mark.label}
      >
        {mark.label}
      </span>
    )
  }
  if (import.meta.env.DEV) console.warn(`[BrandIcon] unknown brand "${name}" (see src/lib/brandIcons.js)`)
  return null
}
