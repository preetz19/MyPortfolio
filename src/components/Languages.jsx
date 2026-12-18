import { Languages as LanguagesIcon } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function Languages() {
  const { portfolio } = useLanguage()
  const { languages } = portfolio

  return (
    <SectionWrapper id="languages">
      <SectionHeading
        eyebrow={languages.eyebrow}
        title={languages.title}
        subtitle={languages.subtitle}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {languages.items.map((item) => (
          <SurfaceCard key={item.language} className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[var(--fg)]">
                {item.language}
              </h3>
              <LanguagesIcon size={18} className="text-[var(--accent)]" />
            </div>
            <p className="mt-2 font-mono text-sm text-[var(--fg-secondary)]">
              {item.proficiency}
            </p>
          </SurfaceCard>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Languages
