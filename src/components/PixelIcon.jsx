import { memo } from 'react'
import { ICONS, PALETTE } from '../assets/pixelIcons'

/**
 * Renders a pixel-art sprite as crisp SVG.
 * @param {string} name   key in ICONS
 * @param {number} size   rendered size in px (height; width keeps aspect)
 * @param {object} colors palette overrides, e.g. { y: '#C9CED6' }
 */
function PixelIcon({ name, size = 20, colors, title, className = '' }) {
  const rows = ICONS[name]
  if (!rows) {
    if (import.meta.env.DEV) console.warn(`[PixelIcon] unknown icon "${name}" (see src/assets/pixelIcons.js)`)
    return null
  }
  const palette = colors ? { ...PALETTE, ...colors } : PALETTE
  const h = rows.length
  const w = Math.max(...rows.map((r) => r.length))

  const pixels = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = palette[row[x]]
      if (fill) pixels.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={fill} />)
    }
  })

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={(size * w) / h}
      height={size}
      shapeRendering="crispEdges"
      className={`inline-block shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {pixels}
    </svg>
  )
}

export default memo(PixelIcon)
