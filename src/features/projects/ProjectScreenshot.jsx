import { assetUrl } from '../../lib/assets'

// Aspect ratio (width / height) of the phone-frame screenshots, e.g. 440×956 exports.
const PHONE_ASPECT = '440 / 956'

/**
 * A project screenshot inside a pixel "device": a browser window by default,
 * or a phone when project.imageFrame === "phone".
 * `fill` makes it sit flush at the bottom of a banner; otherwise it renders standalone.
 */
export default function ProjectScreenshot({ project, fill = false, className = '' }) {
  const src = assetUrl(project.image)
  if (!src) return null
  const alt = `Screenshot of ${project.title}`

  if (project.imageFrame === 'phone') {
    return (
      <div
        className={`overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-ink p-1 shadow-pixel-sm ${
          fill ? 'absolute bottom-[-12px] left-1/2 h-[calc(100%-2.5rem)] -translate-x-1/2 transition-transform duration-200 group-hover:-translate-x-1/2 group-hover:-translate-y-1' : 'mx-auto w-40'
        } ${className}`}
        style={fill ? { aspectRatio: PHONE_ASPECT } : undefined}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full rounded-[6px] object-cover object-top" />
      </div>
    )
  }

  const frame = (
    <div
      className={`flex flex-col overflow-hidden border-[1.5px] border-ink bg-surface ${
        fill
          ? 'min-h-0 rounded-t-[6px] border-b-0 transition-transform duration-200 group-hover:-translate-y-1'
          : 'rounded-[6px] shadow-pixel-sm'
      } ${className}`}
    >
      {/* window title bar */}
      <div className="flex shrink-0 items-center gap-1.5 border-b-[1.5px] border-ink bg-surface px-2.5 py-1.5" aria-hidden>
        <span className="size-2.5 rounded-full border border-ink bg-coral" />
        <span className="size-2.5 rounded-full border border-ink bg-folder" />
        <span className="size-2.5 rounded-full border border-ink bg-mint" />
        <span className="ml-2 h-2.5 flex-1 rounded-full bg-ink/10" />
      </div>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover object-top ${fill ? 'h-auto min-h-0' : 'aspect-[16/8]'}`}
      />
    </div>
  )

  if (!fill) return frame

  // In a banner: the window keeps its natural size, anchored to the bottom, and only
  // shrinks (cropping from the bottom) when the banner is short.
  return (
    <div className="absolute inset-x-[7%] top-[3.25rem] bottom-0 flex flex-col justify-end">
      {frame}
    </div>
  )
}
