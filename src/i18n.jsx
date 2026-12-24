import { createContext, use, useCallback, useMemo, useState } from 'react'
import translations from './data/translations.json'

export const LANGUAGES = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'am', short: 'አማ', name: 'አማርኛ' },
  { code: 'so', short: 'SO', name: 'Soomaali' },
]
export const PAGE_TITLE = 'ETBAS | Ethiopian Trade and Business Association in Somaliland'

/** English text is the key; anything without a translation falls back to English. */
export const translate = (lang, text) => translations[text]?.[lang] ?? text

const LanguageContext = createContext(null)
export const useLanguage = () => use(LanguageContext)

export function LanguageProvider({ initialLang, children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next) => {
    setLangState(next)
    document.documentElement.lang = next
    document.title = translate(next, PAGE_TITLE)
    try {
      localStorage.setItem('etbas-lang', next)
    } catch {
      // Private browsing: the choice just isn't remembered.
    }
    const path = import.meta.env.BASE_URL + (next === 'en' ? '' : `${next}/`)
    history.replaceState(null, '', path + location.hash)
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: (text) => translate(lang, text) }), [lang, setLang])
  return <LanguageContext value={value}>{children}</LanguageContext>
}
