// Theme colors are defined once, in src/index.css (@theme). This file only maps
// accent names to static class names so Tailwind can see every class at build time.
export const ACCENT_BG = {
  lavender: 'bg-lavender',
  mint: 'bg-mint',
  butter: 'bg-butter',
  sky: 'bg-sky',
  peach: 'bg-peach',
  surface: 'bg-surface',
  cream: 'bg-cream',
  ink: 'bg-ink',
}

export const accentBg = (color) => ACCENT_BG[color] ?? ACCENT_BG.lavender

// Pixel-sprite fills (SVG `fill` attributes need literal colors, not CSS vars).
export const TIER_COLORS = {
  gold: '#F2C94C',
  silver: '#C9CED6',
  bronze: '#D49A6A',
}

const CHECKER_ACCENTS = ['lavender', 'mint', 'butter', 'sky', 'peach']

/** Inline style for a pixel checkerboard in the given pastel (uses --color-<name> and --color-<name>-deep). */
export const checkerStyle = (color, size = 16) => {
  const name = CHECKER_ACCENTS.includes(color) ? color : 'lavender'
  const a = `var(--color-${name})`
  const b = `var(--color-${name}-deep)`
  return {
    backgroundColor: a,
    backgroundImage: `linear-gradient(45deg, ${b} 25%, transparent 25%, transparent 75%, ${b} 75%), linear-gradient(45deg, ${b} 25%, transparent 25%, transparent 75%, ${b} 75%)`,
    backgroundSize: `${size}px ${size}px`,
    backgroundPosition: `0 0, ${size / 2}px ${size / 2}px`,
  }
}
