import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  HardDrive,
  Layers,
  Palette,
  Server,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  database: Database,
}

const SKILL_ICONS = {
  FileCode2,
  Palette,
  Braces,
  Atom,
  Coffee,
  Boxes,
  Server,
  Cpu,
  Layers,
  Database,
  HardDrive,
}

function Skills() {
  const { portfolio } = useLanguage()
  const { skills } = portfolio

  return (
    <SectionWrapper id="skills">
      <SectionHeading
        eyebrow={skills.eyebrow}
        title={skills.title}
        subtitle={skills.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.categories.map((category) => {
          const CategoryIcon = CATEGORY_ICONS[category.id] ?? Code2

          return (
            <SurfaceCard key={category.id} className="p-6">
              <div className="flex items-center gap-3 border-b border-[var(--line)] pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] text-[var(--accent)]">
                  <CategoryIcon size={20} />
                </span>
                <h3 className="text-lg font-semibold text-[var(--fg)]">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {category.items.map((item) => {
                  const SkillIcon = SKILL_ICONS[item.icon] ?? Code2

                  return (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-4 py-3 text-[var(--fg)]"
                    >
                      <SkillIcon
                        size={17}
                        className="shrink-0 text-[var(--muted)]"
                      />
                      <span className="font-mono text-sm">{item.name}</span>
                    </li>
                  )
                })}
              </ul>
            </SurfaceCard>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export default Skills
