import { PixelBadge, PixelButton, PixelIcon, SmartLink } from '../../components'
import { gridStyle } from '../../lib/colors'
import { liveLink } from './liveLinks'
import ProjectScreenshot from './ProjectScreenshot'

function QuickLink({ href, icon, children }) {
  return (
    <SmartLink
      href={href}
      className="inline-flex items-center gap-1.5 rounded-[4px] px-1.5 py-0.5 font-mono text-[12.5px] font-semibold underline decoration-[1.5px] underline-offset-4 hover:bg-folder"
    >
      <PixelIcon name={icon} size={12} />
      {children}
    </SmartLink>
  )
}

function ProjectIcon({ project, large = false }) {
  return (
    <span
      className={`grid place-items-center rounded-[8px] border-[1.5px] border-ink bg-surface shadow-pixel-sm ${
        large ? 'size-28 sm:size-32' : 'size-16'
      }`}
    >
      <PixelIcon name={project.icon} size={large ? 64 : 32} />
    </span>
  )
}

/**
 * variant: "spotlight" (2-column feature), "wide" (horizontal), "tall" (sits beside the
 * spotlight on large screens: fixed-height banner, and the body grows and adds the
 * contribution text to match the spotlight's height), or "default".
 */
export default function ProjectCard({ project, onOpen, variant = 'default' }) {
  const spotlight = variant === 'spotlight'
  const wide = variant === 'wide'
  const tall = variant === 'tall'

  return (
    <article
      className={`group flex h-full overflow-hidden rounded-[8px] border-[1.5px] border-ink bg-surface shadow-pixel-sm transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-pixel ${
        wide ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
    >
      {/* Banner */}
      <div
        className={`relative grid shrink-0 place-items-center overflow-hidden border-ink ${
          spotlight
            ? 'h-56 border-b-[1.5px] sm:h-80'
            : wide
              ? 'h-48 border-b-[1.5px] lg:h-auto lg:min-h-56 lg:w-72 lg:border-r-[1.5px] lg:border-b-0'
              : tall
                ? 'min-h-48 flex-1 border-b-[1.5px] lg:h-56 lg:min-h-0 lg:flex-none'
                : 'min-h-48 flex-1 border-b-[1.5px]'
        }`}
        style={gridStyle(project.color, spotlight ? 24 : 16)}
      >
        {project.image ? (
          <ProjectScreenshot project={project} fill />
        ) : (
          <ProjectIcon project={project} large={spotlight} />
        )}
        <span className="absolute top-3 left-3 z-10 flex gap-1.5">
          <PixelBadge color="surface">{project.category}</PixelBadge>
          <PixelBadge color={project.team ? 'mint' : 'butter'}>{project.team ? 'Team' : 'Individual'}</PixelBadge>
        </span>
        {spotlight && (
          <span className="absolute bottom-3 left-3 z-10 rounded-[4px] border-[1.5px] border-ink bg-olive px-2 py-0.5 font-mono text-[12px] font-medium text-cream">
            ★ Featured project
          </span>
        )}
      </div>

      <div className={`flex flex-col ${spotlight || wide ? 'flex-1' : tall ? 'lg:flex-1' : ''} ${spotlight ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}`}>
        <h3 className={`leading-tight font-semibold ${spotlight ? 'text-2xl sm:text-[1.75rem]' : 'text-lg'}`}>{project.title}</h3>
        {project.subtitle && <p className="mt-1 font-mono text-[12px] text-ink-soft">{project.subtitle}</p>}

        <p className="mt-2 text-sm">
          <span className="font-semibold">{project.role}</span>
          {(project.timeline || project.duration) && (
            <span className="text-ink-soft"> · {project.timeline || project.duration}</span>
          )}
        </p>

        <p className={`mt-3 flex-1 text-[15px] text-ink-soft ${spotlight ? 'sm:text-base' : ''}`}>
          {spotlight && project.contribution ? `${project.summary} ${project.contribution}` : project.summary}
          {tall && project.contribution && <span className="hidden lg:inline"> {project.contribution}</span>}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tags.map((t) => (
            <li key={t}>
              <PixelBadge color="surface">{t}</PixelBadge>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t-[1.5px] border-dashed border-ink/25 pt-4">
          <span className="flex flex-wrap gap-1">
            {project.live && (
              <QuickLink href={project.live} icon="external">
                {liveLink(project).short}
              </QuickLink>
            )}
            {project.repo && (
              <QuickLink href={project.repo} icon="github">
                Code
              </QuickLink>
            )}
          </span>
          <PixelButton size="sm" color="butter" onClick={() => onOpen(project)} aria-label={`View details for ${project.title}`}>
            Details ▸
          </PixelButton>
        </div>
      </div>
    </article>
  )
}
