import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import PixelButton from './PixelButton'
import PixelIcon from './PixelIcon'
import { useDialog } from '../hooks/useDialog'
import { accentBg } from '../lib/colors'

/** Accessible dialog styled like an RPG text box. Closes on Escape / backdrop click. */
export default function PixelModal({ open, onClose, title, icon, color = 'lavender', children }) {
  const panelRef = useRef(null)
  const titleId = useId()
  useDialog(panelRef, open, onClose)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="animate-pop relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[12px] border-2 border-ink bg-surface shadow-pixel-lg outline-none"
      >
        <div className={`flex items-center gap-2 border-b-2 border-ink px-4 py-2.5 ${accentBg(color)}`}>
          {icon && <PixelIcon name={icon} size={20} />}
          <h2 id={titleId} className="font-display text-lg font-semibold">
            {title}
          </h2>
          <PixelButton iconOnly size="xs" color="surface" icon="close" onClick={onClose} aria-label="Close" className="ml-auto" />
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
