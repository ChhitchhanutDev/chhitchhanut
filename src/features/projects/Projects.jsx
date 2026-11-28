import { useState } from 'react'
import { PixelButton, SectionHeading } from '../../components'
import { headingId } from '../../config/sections'
import projects from '../../data/projects.json'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

const ALL = 'All'
const CATEGORIES = [ALL, ...new Set(projects.map((p) => p.category))]

/**
 * Bento arrangement for a grid that is 2 columns at `sm` and 3 at `lg`.
 * The spotlight project (if 3+ projects are shown) spans 2 columns in the first row,
 * and the last card stretches to close any gap in the final row at both breakpoints.
 */
function bentoLayout(list) {
  const spotlight = list.length >= 3 ? list.find((p) => p.spotlight) : undefined
  const rest = spotlight ? list.filter((p) => p !== spotlight) : list
  const items = rest.map((project) => ({ project, variant: 'default', span: '' }))
  if (spotlight) items.unshift({ project: spotlight, variant: 'spotlight', span: 'sm:col-span-2' })

  // On large screens the card beside the spotlight stretches to the spotlight's height.
  if (spotlight && items[1]) items[1].variant = 'tall'

  const last = items.at(-1)
  if (!last || last.variant === 'spotlight') return items

  const taken = spotlight ? 2 : 0 // cells the spotlight occupies
  const smLeftover = (taken + rest.length) % 2 // cards alone in the final sm row
  const lgLeftover = (taken + rest.length) % 3 // cards in the final lg row

  const spans = []
  if (smLeftover === 1) spans.push('sm:col-span-2')
  if (lgLeftover === 1) spans.push('lg:col-span-3')
  else if (lgLeftover === 2) spans.push('lg:col-span-2')
  else if (smLeftover === 1) spans.push('lg:col-span-1') // undo the sm stretch on a full lg row

  last.span = spans.join(' ')
  if (lgLeftover !== 0) last.variant = 'wide'
  return items
}

export default function Projects({ id, stage }) {
  const [filter, setFilter] = useState(ALL)
  const [selected, setSelected] = useState(null)

  const visible = filter === ALL ? projects : projects.filter((p) => p.category === filter)
  const layout = bentoLayout(visible)

  return (
    <section id={id} aria-labelledby={headingId(id)}>
      <SectionHeading id={id} stage={stage} color="lavender" eyebrow="Projects" title="Things I've Built">
        Team and individual projects. Open one to see my role and contribution.
      </SectionHeading>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <PixelButton
              key={c}
              size="xs"
              color={filter === c ? 'folder' : 'surface'}
              className="font-mono !font-medium"
              active={filter === c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </PixelButton>
          ))}
        </div>
        <p className="ml-auto font-mono text-[12px] text-ink-soft" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {layout.map(({ project, variant, span }) => (
          <div key={project.id} className={span}>
            <ProjectCard project={project} variant={variant} onOpen={setSelected} />
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
