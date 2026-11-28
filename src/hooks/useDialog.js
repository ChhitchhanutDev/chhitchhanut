import { useEffect, useEffectEvent } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Shared modal behaviour for dialogs and drawers: while `open`, locks page scroll,
 * moves focus into `ref`, traps Tab inside it, closes on Escape, and restores
 * focus to whatever was focused before when it closes.
 */
export function useDialog(ref, open, onClose) {
  const close = useEffectEvent(() => onClose())

  useEffect(() => {
    if (!open) return
    const lastFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab') return
      const focusables = ref.current?.querySelectorAll(FOCUSABLE)
      if (!focusables?.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      lastFocus?.focus?.({ preventScroll: true })
    }
  }, [open, ref])
}
