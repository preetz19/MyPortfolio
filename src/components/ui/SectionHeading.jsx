function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="section-label">{eyebrow}</p>
      <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
