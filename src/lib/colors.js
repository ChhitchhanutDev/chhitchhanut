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
  folder: 'bg-folder',
  coral: 'bg-coral',
  terracotta: 'bg-terracotta',
  olive: 'bg-olive',
  ink: 'bg-ink',
}

export const accentBg = (color) => ACCENT_BG[color] ?? ACCENT_BG.lavender

/** Accents dark enough to need light text on top. */
export const isDarkAccent = (color) => color === 'ink' || color === 'olive'

// Pixel-sprite fills (SVG `fill` attributes need literal colors, not CSS vars).
export const TIER_COLORS = {
  gold: '#E9CF5C',
  silver: '#C9CCC2',
  bronze: '#D49A6A',
}

const PATTERN_ACCENTS = ['lavender', 'mint', 'butter', 'sky', 'peach']

/** Inline style for a fine graph-paper pattern in the given accent (uses --color-<name> and --color-<name>-deep). */
export const gridStyle = (color, size = 16) => {
  const name = PATTERN_ACCENTS.includes(color) ? color : 'lavender'
  const line = `var(--color-${name}-deep)`
  return {
    backgroundColor: `var(--color-${name})`,
    backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
    backgroundSize: `${size}px ${size}px`,
    backgroundPosition: '-1px -1px',
  }
}
