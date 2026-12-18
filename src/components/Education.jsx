import { GraduationCap } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function Education() {
  const { portfolio } = useLanguage()
  const { education } = portfolio

  return (
    <SectionWrapper id="education" alt>
      <SectionHeading
        eyebrow={education.eyebrow}
        title={education.title}
        subtitle={education.subtitle}
      />

      <div className="relative ml-2.5 space-y-5 border-l border-[var(--line)] pl-6 sm:ml-3 sm:pl-8">
        {education.items.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute top-6 -left-[31px] flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-alt)] sm:-left-[39px]" />

            <SurfaceCard className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] text-[var(--accent)]">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--fg)] sm:text-xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-base text-[var(--fg-secondary)]">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pl-13 sm:pl-0">
                  <span className="font-mono text-sm text-[var(--fg)]">
                    {item.duration}
                  </span>
                  {item.score && (
                    <span className="rounded-md border border-[var(--line-strong)] bg-[var(--elevated)] px-2.5 py-0.5 font-mono text-sm text-[var(--accent)]">
                      {item.score}
                    </span>
                  )}
                </div>
              </div>
            </SurfaceCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Education
