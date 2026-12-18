import { Briefcase, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function Experience() {
  const { portfolio } = useLanguage()
  const { experience } = portfolio

  return (
    <SectionWrapper id="experience">
      <SectionHeading
        eyebrow={experience.eyebrow}
        title={experience.title}
        subtitle={experience.subtitle}
      />

      <div className="relative ml-2.5 space-y-6 border-l border-[var(--line)] pl-6 sm:ml-3 sm:pl-8">
        {experience.items.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute top-7 -left-[31px] flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg)] sm:-left-[39px]" />

            <SurfaceCard className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2 text-base font-medium text-[var(--accent)]">
                    <Briefcase size={16} />
                    <span>{item.company}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold text-[var(--fg)]">
                    {item.designation}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1.5 sm:items-end">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm text-[var(--fg)]">
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--line-strong)] bg-[var(--elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--fg-secondary)]">
                      <CheckCircle2
                        size={12}
                        className="text-[var(--fg-secondary)]"
                      />
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--muted)]">{item.location}</p>
                </div>
              </div>

              <p className="mt-4 border-t border-[var(--line)] pt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[17px]">
                {item.description}
              </p>
            </SurfaceCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Experience
