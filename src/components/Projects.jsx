import { ArrowUpRight, Trophy } from 'lucide-react'
import leaveManagementImg from '../assets/projects/leave-management.png'
import smartAttendanceImg from '../assets/projects/smart-attendance.png'
import storyBuddyImg from '../assets/projects/storybuddy.png'
import weatherAppImg from '../assets/projects/weather-app.png'
import { useLanguage } from '../context/useLanguage'
import { GithubIcon } from './ui/BrandIcons'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

const PROJECT_IMAGES = {
  projectOne: leaveManagementImg,
  projectTwo: smartAttendanceImg,
  projectThree: weatherAppImg,
  storyBuddy: storyBuddyImg,
}

function Projects() {
  const { portfolio } = useLanguage()
  const { projects, ui } = portfolio

  return (
    <SectionWrapper id="projects" alt>
      <SectionHeading
        eyebrow={projects.eyebrow}
        title={projects.title}
        subtitle={projects.subtitle}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.items.map((project) => {
          const imageSrc =
            PROJECT_IMAGES[project.imageKey] ?? project.image ?? leaveManagementImg
          const githubText = project.githubLabel
            ? ui.githubRepo
            : ui.githubDefault

          return (
            <SurfaceCard
              key={project.id}
              className="group flex h-full flex-col justify-between overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50"
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-[var(--line)] bg-[var(--elevated)]">
                  <img
                    src={imageSrc}
                    alt={`${project.title} thumbnail`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {project.badge && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/50 bg-[#0B0B0B]/90 px-3 py-1 font-mono text-xs font-medium text-[#93C5FD] backdrop-blur-sm">
                      <Trophy size={13} className="shrink-0" />
                      {project.badge}
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[var(--muted)]">
                      {project.meta}
                    </p>
                    {project.category && (
                      <span className="rounded-md border border-[var(--line-strong)] bg-[var(--elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--accent)]">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-[var(--fg)]">
                    {project.title}
                  </h3>

                  {(project.duration || project.venue) && (
                    <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                      {[project.duration, project.venue]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}

                  <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)]">
                    {project.description}
                  </p>

                  {project.features.length > 0 && (
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-[var(--fg-secondary)] sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--line-strong)] bg-[var(--elevated)] px-2.5 py-1 font-mono text-xs text-[var(--fg-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] px-6 py-4 text-sm font-medium">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] px-3.5 py-2 text-[var(--fg)] transition-colors hover:bg-[var(--hover)]"
                  >
                    <GithubIcon size={16} />
                    {githubText}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title={`${githubText} — ${ui.githubPending}`}
                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-3.5 py-2 text-[var(--muted)] opacity-80"
                  >
                    <GithubIcon size={16} />
                    {githubText}
                  </button>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-2 text-[var(--accent)] transition-colors hover:bg-[var(--hover)]"
                  >
                    {ui.liveDemo}
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title={`${ui.liveDemo} — ${ui.githubPending}`}
                    className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--elevated)] px-3.5 py-2 text-[var(--muted)] opacity-80"
                  >
                    {ui.liveDemo}
                    <ArrowUpRight size={16} />
                  </button>
                )}
              </div>
            </SurfaceCard>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export default Projects
