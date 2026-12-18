import { Mail } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const ICON_MAP = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Mail,
}

function SocialLinks({ size = 'md', className = '' }) {
  const { portfolio } = useLanguage()
  const { contact, ui } = portfolio

  const buttonSize = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11'
  const iconSize = size === 'sm' ? 17 : 19

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {contact.channels.map((item) => {
        const Icon = ICON_MAP[item.icon]

        if (!item.url) {
          return (
            <span
              key={item.id}
              role="img"
              aria-label={item.label}
              title={`${item.label} (${ui.githubPending})`}
              className={`inline-flex ${buttonSize} cursor-default items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--muted)]`}
            >
              {Icon && <Icon size={iconSize} />}
            </span>
          )
        }

        const isMail = item.id === 'email'
        const href = isMail ? `mailto:${item.url}` : item.url

        return (
          <a
            key={item.id}
            href={href}
            aria-label={item.label}
            title={item.label}
            target={isMail ? undefined : '_blank'}
            rel={isMail ? undefined : 'noopener noreferrer'}
            className={`inline-flex ${buttonSize} items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors duration-200 hover:bg-[var(--hover)] hover:text-[var(--fg)]`}
          >
            {Icon && <Icon size={iconSize} />}
          </a>
        )
      })}
    </div>
  )
}

export default SocialLinks
