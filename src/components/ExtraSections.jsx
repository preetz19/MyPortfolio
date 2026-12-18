import { EXTRA_SECTIONS } from '../data/portfolioData'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function ExtraSections() {
  if (!EXTRA_SECTIONS || EXTRA_SECTIONS.length === 0) return null

  return EXTRA_SECTIONS.map((section, index) => {
    if (!section?.items?.length) return null

    return (
      <SectionWrapper
        key={section.id || section.title}
        id={section.id}
        alt={index % 2 === 0}
      >
        <SectionHeading
          eyebrow={section.eyebrow || section.title}
          title={section.title}
          subtitle={section.subtitle}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {section.items.map((item) => (
            <SurfaceCard key={item.title} className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                {item.title && (
                  <h3 className="text-lg font-semibold text-[var(--fg)]">
                    {item.title}
                  </h3>
                )}
                {item.meta && (
                  <span className="font-mono text-sm text-[var(--muted)]">
                    {item.meta}
                  </span>
                )}
              </div>

              {item.description && (
                <p className="mt-2.5 text-base leading-relaxed text-[var(--fg-secondary)]">
                  {item.description}
                </p>
              )}

              {item.bullets?.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-[var(--fg-secondary)]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--line-strong)] bg-[var(--elevated)] px-2.5 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </SurfaceCard>
          ))}
        </div>
      </SectionWrapper>
    )
  })
}

export default ExtraSections
