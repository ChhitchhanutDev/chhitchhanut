import { accentBg } from '../lib/colors'

/** Small monospace tag. */
export default function PixelBadge({ color = 'butter', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border-[1.5px] border-ink px-1.5 py-px font-mono text-[11.5px] leading-snug font-medium ${accentBg(color)} ${className}`}
    >
      {children}
    </span>
  )
}
