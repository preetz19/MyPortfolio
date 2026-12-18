import { motion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import SocialLinks from './ui/SocialLinks'

function Hero({ onOpenResume }) {
  const { portfolio } = useLanguage()
  const { hero, ui } = portfolio

  return (
    <section id="home" className="bg-[var(--bg)] pt-16 sm:pt-20">
      <div className="section-container flex min-h-[calc(100vh-80px)] flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="section-label">{hero.eyebrow}</p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl">
            {hero.name}
          </h1>

          <p className="mt-3 text-xl font-medium text-[var(--accent)] sm:text-2xl">
            {hero.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--btn-bg)] px-5 py-2.5 text-base font-semibold text-[var(--btn-fg)] transition-opacity duration-150 hover:opacity-90"
            >
              <FileText size={17} />
              {ui.resume}
            </button>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-2.5 text-base font-medium text-[var(--fg)] transition-colors duration-150 hover:bg-[var(--hover)]"
            >
              {ui.viewProjects}
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <SocialLinks />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
