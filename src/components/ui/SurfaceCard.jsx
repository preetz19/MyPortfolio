function SurfaceCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`rounded-xl border border-[var(--line)] bg-[var(--surface)] transition-colors duration-200 ${
        hover ? 'hover:border-[var(--line-strong)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default SurfaceCard
