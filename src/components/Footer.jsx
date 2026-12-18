import { useLanguage } from '../context/useLanguage'
import SocialLinks from './ui/SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  const { portfolio } = useLanguage()
  const { navLinks, siteMeta, ui } = portfolio

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="font-mono text-base font-semibold text-[var(--fg)]"
          >
            {siteMeta.brand}
          </a>
          <p className="mt-1 text-sm text-[var(--muted)]">
            © {CURRENT_YEAR} {ui.copyrightSuffix}
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[var(--fg-secondary)]">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="transition-colors hover:text-[var(--fg)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <SocialLinks size="sm" />
      </div>
    </footer>
  )
}

export default Footer
