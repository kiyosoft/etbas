import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { LANGUAGES, PAGE_TITLE, translate } from './i18n.jsx'
import { SUMMARY } from './data/content.jsx'

export const languages = LANGUAGES.map((l) => l.code)
export const render = (lang) => ({
  html: renderToString(<App lang={lang} />),
  title: translate(lang, PAGE_TITLE),
  description: translate(lang, SUMMARY),
})
