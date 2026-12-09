import { useEffect, useState } from 'react'
import { translations } from '../i18n/translations'
import { LanguageContext } from './useLanguage'

const STORAGE_KEY = 'ssra_lang'

function resolveInitialLanguage() {
  if (typeof window === 'undefined') return 'en'
  try {
    const params = new URLSearchParams(window.location.search)
    const urlLang = params.get('lang')
    if (urlLang === 'ta' || urlLang === 'en') {
      return urlLang
    }
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'ta' || saved === 'en') {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(resolveInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage access errors
    }
  }, [lang])

  const setLang = (nextLang) => {
    if (nextLang === 'en' || nextLang === 'ta') {
      setLangState(nextLang)
    }
  }

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'ta' : 'en'))
  }

  const t = translations[lang] || translations.en

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
