import { accentBg } from '../lib/colors'

export default function PixelBadge({ color = 'butter', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[6px] border-2 border-ink px-2 py-0.5 font-body text-[13px] leading-tight font-bold ${accentBg(color)} ${className}`}
    >
      {children}
    </span>
  )
}
