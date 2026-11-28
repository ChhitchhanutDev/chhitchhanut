import { PixelBadge, PixelCard, SectionHeading } from '../../components'
import profile from '../../data/profile.json'
import skills from '../../data/skills.json'
import { headingId } from '../../config/sections'
import SkillsPanel from './SkillsPanel'

function BadgeGroup({ title, items, color }) {
  if (!items?.length) return null
  return (
    <div>
      <h4 className="eyebrow mb-2">{title}</h4>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <PixelBadge color={color}>{item}</PixelBadge>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function About({ id, stage }) {
  return (
    <section id={id} aria-labelledby={headingId(id)}>
      <SectionHeading id={id} stage={stage} color="peach" eyebrow="About" title="About Me">
        Who I am, what I care about, and the tools I work with.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <PixelCard title="Bio" icon="user" color="peach" className="lg:col-span-7">
          <div className="space-y-3 leading-relaxed">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </PixelCard>

        <PixelCard title="Strengths" icon="star" color="butter" className="lg:col-span-5">
          <div className="space-y-5">
            <BadgeGroup title="Soft skills" items={skills.softSkills} color="folder" />
            <BadgeGroup
              title="Languages"
              items={profile.languages?.map((l) => `${l.name} · ${l.level}`)}
              color="sky"
            />
            <BadgeGroup title="Interests" items={profile.interests} color="surface" />
          </div>
        </PixelCard>

        <div className="lg:col-span-12">
          <SkillsPanel />
        </div>
      </div>
    </section>
  )
}
