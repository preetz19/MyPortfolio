import { motion } from 'framer-motion'

function SectionWrapper({ id, alt = false, children, className = '' }) {
  return (
    <section
      id={id}
      className={`border-t border-[var(--line)] transition-colors duration-200 ${
        alt ? 'bg-[var(--bg-alt)]' : 'bg-[var(--bg)]'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`section-container ${className}`}
      >
        {children}
      </motion.div>
    </section>
  )
}

export default SectionWrapper
