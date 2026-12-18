import { ArrowUpRight, Mail } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import SectionHeading from './ui/SectionHeading'
import SectionWrapper from './ui/SectionWrapper'
import SurfaceCard from './ui/SurfaceCard'

const CONTACT_ICON_MAP = {
  Linkedin: LinkedinIcon,
  Github: GithubIcon,
  Mail,
}

function Contact() {
  const { portfolio } = useLanguage()
  const { contact, ui } = portfolio

  return (
    <SectionWrapper id="contact" alt>
      <SectionHeading
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {contact.channels.map((channel) => {
          const Icon = CONTACT_ICON_MAP[channel.icon] ?? Mail
          const hasUrl = Boolean(channel.url)
          const isEmail = channel.id === 'email'
          const href = isEmail && hasUrl ? `mailto:${channel.url}` : channel.url
          const displayText =
            channel.display ||
            (hasUrl
              ? channel.url
              : isEmail
                ? ui.emailPending
                : ui.githubPending)

          const cardContent = (
            <SurfaceCard className="group flex h-full items-center justify-between gap-3 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--elevated)] text-[var(--accent)] transition-colors duration-200 group-hover:border-[var(--accent)]/50 group-hover:bg-[var(--hover)]">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-[var(--fg)]">
                    {channel.label}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-sm text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--fg-secondary)]">
                    {displayText}
                  </p>
                </div>
              </div>

              {hasUrl && (
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                />
              )}
            </SurfaceCard>
          )

          if (!hasUrl) {
            return (
              <div key={channel.id} aria-label={channel.label}>
                {cardContent}
              </div>
            )
          }

          return (
            <a
              key={channel.id}
              href={href}
              aria-label={channel.label}
              target={isEmail ? undefined : '_blank'}
              rel={isEmail ? undefined : 'noopener noreferrer'}
              className="block rounded-xl focus:outline-none"
            >
              {cardContent}
            </a>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export default Contact
