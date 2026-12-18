import { Award } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function Certifications() {
  const { portfolio } = useLanguage()
  const { certifications } = portfolio

  return (
    <SectionWrapper id="certifications">
      <SectionHeading
        eyebrow={certifications.eyebrow}
        title={certifications.title}
        subtitle={certifications.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.items.map((cert) => (
          <SurfaceCard key={cert.id} className="p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] text-[var(--accent)]">
              <Award size={20} />
            </span>

            <h3 className="mt-4 text-lg font-semibold text-[var(--fg)]">
              {cert.title}
            </h3>
            <p className="mt-1.5 font-mono text-sm text-[var(--fg-secondary)]">
              {cert.issuer}
            </p>
          </SurfaceCard>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Certifications
