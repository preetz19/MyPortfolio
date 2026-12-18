
import profileImg from '../assets/Pinky.png'
import { useLanguage } from '../context/useLanguage'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

function About() {
  const { portfolio } = useLanguage()
  const { about } = portfolio

  return (
    <SectionWrapper id="about" alt>
      <SectionHeading
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.subtitle}
      />

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
        <SurfaceCard className="p-4 sm:p-5 md:col-span-4" hover={false}>
          <div className="mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--elevated)] sm:max-w-[300px] md:max-w-full">
            <img
              src={profileImg}
              alt="Preethi V"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-5 space-y-3.5 px-1 pb-1">
            {about.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-[var(--line)] pb-3 last:border-none last:pb-0"
              >
                <p className="font-mono text-xs tracking-wider text-[var(--muted)] uppercase">
                  {fact.label}
                </p>
                <p className="mt-1 text-base font-medium text-[var(--fg)]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard
          className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8"
          hover={false}
        >
          <div className="space-y-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[17px]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-3">
            {about.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[var(--line)] bg-[var(--elevated)] p-4"
              >
                <p className="font-mono text-xs font-medium text-[var(--muted)] uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[15px] leading-snug font-medium text-[var(--fg)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </SectionWrapper>
  )
}

export default About



