import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import PixelIcon from './PixelIcon'
import TitleBar from './TitleBar'
import { useDialog } from '../hooks/useDialog'

/**
 * Accessible modal dialog styled as an OS window: olive title bar with a file `path`,
 * coral close button, and the `title` as the first heading. Closes on Escape / backdrop click.
 */
export default function PixelModal({ open, onClose, title, path, icon, children }) {
  const panelRef = useRef(null)
  const titleId = useId()
  useDialog(panelRef, open, onClose)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-2 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-ink/35" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="animate-window relative flex max-h-[calc(100dvh-1rem)] w-full max-w-2xl flex-col overflow-hidden rounded-[8px] border-[1.5px] border-ink bg-surface shadow-window outline-none sm:max-h-[88vh]"
      >
        <TitleBar path={path ?? title} onClose={onClose} closeLabel="Close" />
        <div className="overflow-y-auto p-5 sm:p-6">
          <h2 id={titleId} className="mb-4 flex items-center gap-2.5 text-2xl leading-tight font-semibold">
            {icon && <PixelIcon name={icon} size={20} />}
            {title}
          </h2>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}
