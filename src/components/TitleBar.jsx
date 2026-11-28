function CloseButton({ label, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid h-7 w-8 shrink-0 cursor-pointer place-items-center rounded-[5px] border-[1.5px] border-ink bg-coral text-ink transition-[filter,transform] hover:brightness-[0.96] active:translate-y-px ${className}`}
    >
      <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden className="stroke-current" strokeWidth="1.75" strokeLinecap="round">
        <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" />
      </svg>
    </button>
  )
}

/** Olive title bar with a terminal-style path on the left and a close button on the right. */
export default function TitleBar({ path, titleId, active = true, onClose, closeLabel, className = '', ...rest }) {
  return (
    <div
      className={`flex h-10 shrink-0 items-center gap-3 border-b-[1.5px] border-ink pr-1.5 pl-3 text-cream transition-colors select-none ${
        active ? 'bg-olive' : 'bg-olive-muted'
      } ${className}`}
      {...rest}
    >
      <span aria-hidden className="flex gap-1">
        <span className="size-2 rounded-full border border-ink/60 bg-folder" />
        <span className="size-2 rounded-full border border-ink/60 bg-cream/70" />
      </span>
      <span id={titleId} className="min-w-0 truncate font-mono text-[13px] font-medium tracking-tight">
        {path}
      </span>
      {onClose && <CloseButton label={closeLabel} onClick={onClose} className="ml-auto" />}
    </div>
  )
}
