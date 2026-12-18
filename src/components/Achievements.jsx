import { Trophy } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function Achievements() {
  const { portfolio } = useLanguage()
  const { achievements } = portfolio

  return (
    <SectionWrapper id="achievements" alt>
      <SectionHeading
        eyebrow={achievements.eyebrow}
        title={achievements.title}
        subtitle={achievements.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {achievements.items.map((item) => (
          <SurfaceCard key={item.id} className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] text-[var(--accent)]">
                <Trophy size={20} />
              </span>
              <span className="font-mono text-sm text-[var(--muted)]">
                {item.meta}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-[var(--fg)] sm:text-xl">
              {item.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--fg-secondary)]">
              {item.description}
            </p>
          </SurfaceCard>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Achievements
