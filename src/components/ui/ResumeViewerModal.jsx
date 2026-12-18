import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, X } from 'lucide-react'
import { useLanguage } from '../../context/useLanguage'

function ResumeViewerModal({ open, pdfUrl, onDownload, onClose }) {
  const { portfolio } = useLanguage()
  const { siteMeta, ui } = portfolio

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${siteMeta.brand} ${ui.resumePdfTitle}`}
            className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg-alt)] px-4 py-3 sm:px-6">
              <div>
                <p className="font-mono text-xs tracking-wider text-[var(--muted)] uppercase">
                  {ui.resumePdfTitle}
                </p>
                <h2 className="text-base font-semibold text-[var(--fg)] sm:text-lg">
                  {siteMeta.brand}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--hover)]"
                  >
                    <ExternalLink size={15} />
                    <span className="hidden sm:inline">{ui.openNewTab}</span>
                    <span className="sm:hidden">{ui.openShort}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-bg)] px-3.5 py-1.5 text-sm font-semibold text-[var(--btn-fg)] transition-opacity hover:opacity-90"
                >
                  <Download size={15} />
                  <span>{ui.download}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={ui.closeResumeViewer}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-white">
              {pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  title={`${siteMeta.brand} ${ui.resumePdfTitle}`}
                  className="h-full w-full border-0 bg-white"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[var(--surface)] text-base text-[var(--muted)]">
                  {ui.generatingResume}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ResumeViewerModal
