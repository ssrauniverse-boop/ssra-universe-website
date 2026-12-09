import { createContext, useContext } from 'react'
import { translations } from '../i18n/translations'

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
})

export function useLanguage() {
  return useContext(LanguageContext)
}
