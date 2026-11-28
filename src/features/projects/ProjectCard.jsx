import { PixelBadge, PixelButton, PixelIcon, SmartLink } from '../../components'
import { checkerStyle } from '../../lib/colors'
import { liveLink } from './liveLinks'
import ProjectScreenshot from './ProjectScreenshot'

function QuickLink({ href, icon, children }) {
  return (
    <SmartLink
      href={href}
      className="inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5 text-sm font-bold underline decoration-2 underline-offset-4 hover:bg-butter"
    >
      <PixelIcon name={icon} size={12} />
      {children}
    </SmartLink>
  )
}

function ProjectIcon({ project, large = false }) {
  return (
    <span
      className={`grid place-items-center rounded-[12px] border-2 border-ink bg-surface shadow-pixel ${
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
      className={`group flex h-full overflow-hidden rounded-[12px] border-2 border-ink bg-surface shadow-pixel transition-transform duration-150 hover:-translate-y-1 ${
        wide ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
    >
      {/* Banner */}
      <div
        className={`relative grid shrink-0 place-items-center overflow-hidden border-ink ${
          spotlight
            ? 'h-60 border-b-2 sm:h-[26rem]'
            : wide
              ? 'h-48 border-b-2 lg:h-auto lg:min-h-56 lg:w-72 lg:border-r-2 lg:border-b-0'
              : tall
                ? 'min-h-48 flex-1 border-b-2 lg:h-56 lg:min-h-0 lg:flex-none'
                : 'min-h-48 flex-1 border-b-2'
        }`}
        style={checkerStyle(project.color, spotlight ? 24 : 16)}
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
          <span className="absolute bottom-3 left-3 z-10 rounded-[8px] border-2 border-ink bg-ink px-2.5 py-1 font-display text-sm font-semibold text-cream">
            ★ Featured project
          </span>
        )}
      </div>

      <div className={`flex flex-col ${spotlight || wide ? 'flex-1' : tall ? 'lg:flex-1' : ''} ${spotlight ? 'p-6' : 'p-5'}`}>
        <h3 className={`font-display leading-tight font-bold ${spotlight ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
        {project.subtitle && <p className="mt-1 text-sm font-semibold text-ink-soft">{project.subtitle}</p>}

        <p className="mt-2 text-sm">
          <span className="font-bold">{project.role}</span>
          {(project.timeline || project.duration) && (
            <span className="text-ink-soft"> · {project.timeline || project.duration}</span>
          )}
        </p>

        <p className={`mt-3 flex-1 text-ink-soft ${spotlight ? 'text-lg' : ''}`}>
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

        <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink/30 pt-4">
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
