import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ResumeViewerModal from './components/ui/ResumeViewerModal'
import { LanguageProvider } from './context/LanguageContext'
import { PORTFOLIO_DATA } from './data/portfolioData'
import Home from './pages/Home'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState('')

  useEffect(() => {
    const isLight = theme === 'light'
    document.documentElement.classList.toggle('light', isLight)
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark'
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      /* ignore storage errors */
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl)
      }
    }
  }, [pdfUrl])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleOpenResume = async () => {
    setResumeOpen(true)
    const { createResumePdfBlobUrl } = await import('./utils/generateResumePdf')
    const nextUrl = createResumePdfBlobUrl(PORTFOLIO_DATA)
    setPdfUrl((prevUrl) => {
      if (prevUrl) URL.revokeObjectURL(prevUrl)
      return nextUrl
    })
  }

  const handleCloseResume = () => {
    setResumeOpen(false)
  }

  const handleDownloadResume = async () => {
    const { downloadResumePdf } = await import('./utils/generateResumePdf')
    downloadResumePdf(PORTFOLIO_DATA)
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)] transition-colors duration-200">
          <Navbar
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenResume={handleOpenResume}
          />
          <Home onOpenResume={handleOpenResume} />
          <Footer />
          <ResumeViewerModal
            open={resumeOpen}
            pdfUrl={pdfUrl}
            onDownload={handleDownloadResume}
            onClose={handleCloseResume}
          />
        </div>
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
