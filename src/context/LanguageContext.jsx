import { useEffect, useMemo, useState } from 'react'
import {
  getTranslatedPortfolio,
  LANGUAGE_OPTIONS,
} from '../i18n/translations.js'
import { LanguageContext } from './useLanguage.js'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(() => {
    const currentLanguage =
      LANGUAGE_OPTIONS.find((opt) => opt.code === language) ??
      LANGUAGE_OPTIONS[0]

    return {
      language,
      setLanguage,
      languageOptions: LANGUAGE_OPTIONS,
      currentLanguage,
      portfolio: getTranslatedPortfolio(language),
    }
  }, [language])

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}
