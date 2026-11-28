import { PixelBadge, PixelButton, PixelModal } from '../../components'
import { filePath } from '../../config/sections'
import { liveLink } from './liveLinks'
import ProjectScreenshot from './ProjectScreenshot'

function Detail({ label, children }) {
  return (
    <div className="rounded-[6px] border-[1.5px] border-ink bg-cream px-3 py-2">
      <dt className="eyebrow">{label}</dt>
      <dd className="font-display text-sm font-medium">{children}</dd>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  return (
    <PixelModal
      open={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ''}
      path={project ? filePath('projects', project.id) : ''}
      icon={project?.icon}
    >
      {project && (
        <>
          {project.image && <ProjectScreenshot project={project} className="mb-5" />}
          <div className="flex flex-wrap gap-2">
            <PixelBadge color="folder">{project.category}</PixelBadge>
            <PixelBadge color={project.team ? 'lavender' : 'peach'}>
              {project.team ? 'Team project' : 'Individual project'}
            </PixelBadge>
          </div>

          <dl className="mt-4 grid gap-2 sm:grid-cols-2">
            {project.role && <Detail label="Role">{project.role}</Detail>}
            {project.timeline && <Detail label="Timeline">{project.timeline}</Detail>}
            {project.duration && <Detail label="Duration">{project.duration}</Detail>}
            {project.subtitle && <Detail label="Type">{project.subtitle}</Detail>}
          </dl>

          <h3 className="eyebrow mt-5">Overview</h3>
          <p className="mt-1 leading-relaxed">{project.description}</p>

          {project.contribution && (
            <>
              <h3 className="eyebrow mt-5">My contribution</h3>
              <p className="mt-1 leading-relaxed">{project.contribution}</p>
            </>
          )}

          {project.responsibilities?.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {project.responsibilities.map((r) => (
                <li key={r} className="flex gap-2 text-sm">
                  <span aria-hidden className="mt-0.5 text-xs">▸</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          )}

          <h3 className="eyebrow mt-5">Tech stack</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <li key={t}>
                <PixelBadge color="surface">{t}</PixelBadge>
              </li>
            ))}
          </ul>

          {(project.live || project.repo) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live && (
                <PixelButton href={project.live} color="ink" iconRight="external">
                  {liveLink(project).long}
                </PixelButton>
              )}
              {project.repo && (
                <PixelButton href={project.repo} color="lavender" icon="github">
                  Repository
                </PixelButton>
              )}
            </div>
          )}
        </>
      )}
    </PixelModal>
  )
}
