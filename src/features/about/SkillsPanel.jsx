import { useId, useState } from 'react'
import { BrandIcon, PixelBadge, PixelCard, PixelIcon } from '../../components'
import { accentBg } from '../../lib/colors'
import skills from '../../data/skills.json'

function SkillTile({ skill, category }) {
  return (
    <li className="flex flex-col items-center justify-center gap-2.5 rounded-[6px] border-[1.5px] border-ink bg-cream p-4 text-center shadow-pixel-sm transition-transform hover:-translate-y-0.5 hover:bg-surface">
      <span className="flex h-14 min-w-14 items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-ink bg-surface px-2.5">
        {skill.icons?.length ? (
          skill.icons.map((i) => <BrandIcon key={i} name={i} size={skill.icons.length > 1 ? 24 : 30} />)
        ) : (
          <PixelIcon name={category.icon} size={22} />
        )}
      </span>
      <span className="text-[14px] leading-tight font-semibold">{skill.name}</span>
    </li>
  )
}

export default function SkillsPanel({ titleId }) {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const category = skills.categories[active]
  const total = skills.categories.reduce((n, c) => n + c.skills.length, 0)

  return (
    <PixelCard
      title="Technical Skills"
      titleId={titleId}
      icon="code"
      color="mint"
      bodyClassName="p-0"
      headerRight={<PixelBadge color="surface">{total} skills</PixelBadge>}
    >
      <div className="flex flex-col md:flex-row">
        {/* Categories */}
        <div
          role="tablist"
          aria-label="Skill categories"
          aria-orientation="vertical"
          className="flex gap-2 overflow-x-auto border-b-[1.5px] border-ink bg-cream p-3 md:w-52 md:flex-col md:border-r-[1.5px] md:border-b-0"
        >
          {skills.categories.map((c, i) => {
            const selected = i === active
            return (
              <button
                key={c.name}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
                  if (!dir) return
                  e.preventDefault()
                  const next = (i + dir + skills.categories.length) % skills.categories.length
                  setActive(next)
                  document.getElementById(`${baseId}-tab-${next}`)?.focus()
                }}
                className={`flex shrink-0 items-center gap-2.5 rounded-[6px] border-[1.5px] border-ink px-3 py-2 text-left font-mono text-[13px] font-medium transition-colors ${
                  selected ? `${accentBg(c.color)} shadow-pixel-sm` : 'bg-surface hover:bg-folder/40'
                }`}
              >
                <PixelIcon name={c.icon} size={16} />
                <span>{c.name}</span>
                <span className="ml-auto pl-2 font-mono text-[11px] text-ink-soft">{c.skills.length}</span>
              </button>
            )
          })}
        </div>

        {/* Skills */}
        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="flex-1 p-4 sm:p-5">
          <ul key={category.name} className="animate-pop grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {category.skills.map((s) => (
              <SkillTile key={s.name} skill={s} category={category} />
            ))}
          </ul>
        </div>
      </div>
    </PixelCard>
  )
}
