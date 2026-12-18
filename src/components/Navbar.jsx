import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  FileText,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/useLanguage'

function Navbar({ theme, onToggleTheme, onOpenResume }) {
  const {
    language,
    setLanguage,
    languageOptions,
    currentLanguage,
    portfolio,
  } = useLanguage()
  const { navLinks, siteMeta, ui } = portfolio

  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langDropdownRef = useRef(null)

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [navLinks])

  useEffect(() => {
    if (!langOpen) return undefined

    const handleClickOutside = (event) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target)
      ) {
        setLangOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [langOpen])

  const handleSelectLanguage = (code) => {
    setLanguage(code)
    setLangOpen(false)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 sm:px-4">
      <nav
        aria-label="Primary Navigation"
        style={{
          backgroundColor: 'var(--nav-bg)',
          boxShadow: 'var(--nav-shadow)',
        }}
        className="pointer-events-auto relative flex h-12 max-w-full items-center gap-0.5 rounded-full border border-[var(--line)] p-1 backdrop-blur-md transition-colors duration-200 sm:gap-1"
      >
        <a
          href="#home"
          onClick={() => {
            setMobileOpen(false)
            setLangOpen(false)
          }}
          aria-label={`${siteMeta.brand} — ${ui.resume}`}
          title={siteMeta.brand}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-xs font-bold tracking-tight text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--hover)]"
        >
          {siteMeta.shortMark}
        </a>

        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative block rounded-full px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 lg:px-3 lg:text-sm ${
                    isActive
                      ? 'text-[var(--fg)]'
                      : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pill-nav-active"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--hover)]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-5 w-px bg-[var(--line-strong)] md:block lg:mx-1"
        />

        <div className="flex items-center gap-0.5">
          <div ref={langDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev)
                setMobileOpen(false)
              }}
              aria-label={ui.selectLanguage}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              title={`${ui.selectLanguage}: ${currentLanguage.name}`}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--hover)] hover:text-[var(--fg)] sm:px-3"
            >
              <Globe size={16} className="shrink-0" />
              <span className="hidden xl:inline">{currentLanguage.name}</span>
              <span className="font-mono xl:hidden">
                {currentLanguage.short}
              </span>
              <ChevronDown
                size={13}
                className={`shrink-0 transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  role="listbox"
                  aria-label={ui.selectLanguage}
                  style={{
                    backgroundColor: 'var(--nav-bg)',
                    boxShadow: 'var(--nav-shadow)',
                  }}
                  className="absolute right-0 mt-3 w-52 overflow-hidden rounded-2xl border border-[var(--line)] p-1.5 backdrop-blur-md"
                >
                  {languageOptions.map((option) => {
                    const isSelected = option.code === language
                    const displayLabel =
                      option.nativeName === option.name
                        ? option.name
                        : `${option.nativeName} (${option.name})`

                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectLanguage(option.code)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                          isSelected
                            ? 'bg-[var(--hover)] font-medium text-[var(--fg)]'
                            : 'text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span aria-hidden="true">{option.flag}</span>
                          <span className="truncate">{displayLabel}</span>
                        </span>
                        {isSelected && (
                          <Check
                            size={14}
                            className="shrink-0 text-[var(--accent)]"
                          />
                        )}
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? ui.switchToLight : ui.switchToDark}
            title={theme === 'dark' ? ui.switchToLight : ui.switchToDark}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--hover)] hover:text-[var(--fg)]"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            aria-label={ui.resumePdfTitle}
            title={ui.resume}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--hover)] hover:text-[var(--fg)]"
          >
            <FileText size={17} />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev)
              setLangOpen(false)
            }}
            aria-label={mobileOpen ? ui.closeMenu : ui.openMenu}
            aria-expanded={mobileOpen}
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--hover)] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{
              backgroundColor: 'var(--nav-bg)',
              boxShadow: 'var(--nav-shadow)',
            }}
            className="pointer-events-auto mt-2.5 w-full max-w-xs overflow-hidden rounded-2xl border border-[var(--line)] p-2 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--hover)] text-[var(--fg)]'
                          : 'text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
