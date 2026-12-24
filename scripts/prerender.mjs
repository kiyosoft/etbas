// Writes ready-to-show HTML for each language: / (English), /am/ and /so/.
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { languages, render } from '../.ssr/entry-server.js'

const base = process.env.BASE_PATH || '/'
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
let template = await readFile('dist/index.html', 'utf8')

// Styles go straight into the page, saving a round trip before anything shows.
const link = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const cssFile = `dist/${link[1].slice(base.length)}`
const css = await readFile(cssFile, 'utf8')
template = template.replace(link[0], () => `<style>${css}</style>`)
await rm(cssFile)

const assets = await readdir('dist/assets')
const font = (prefix) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}assets/${assets.find((a) => a.startsWith(prefix))}">`

for (const lang of languages) {
  // Old ?lang= links, a remembered choice or the browser's language lead to the right page.
  const redirect = `(function(){var P=${JSON.stringify(lang)},L=['en','am','so'],w=new URLSearchParams(location.search).get('lang');if(L.indexOf(w)<0){w=P;if(P==='en'){try{w=localStorage.getItem('etbas-lang')}catch(e){}if(L.indexOf(w)<0)w=(navigator.languages||[navigator.language]).map(function(x){return x.slice(0,2)}).find(function(x){return L.indexOf(x)>=0})||'en'}}if(w!==P)location.replace(${JSON.stringify(base)}+(w==='en'?'?lang=en':w+'/')+location.hash)})()`
  const page = render(lang)
  const head = [
    `<script>${redirect}</script>`,
    `<meta name="description" content="${escape(page.description)}">`,
    process.env.NOINDEX ? '<meta name="robots" content="noindex, nofollow">' : '',
    font('plus-jakarta-sans-latin-wght-normal'),
    lang === 'am' ? font('ethiopic') : '',
  ].filter(Boolean).join('\n')
  const html = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(page.title)}</title>`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => page.html)

  for (const [, url] of html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)) {
    if (!existsSync(`dist/${url.slice(base.length)}`)) throw new Error(`Missing file: ${url}`)
  }
  const dir = lang === 'en' ? 'dist' : `dist/${lang}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}/index.html`, html)
  console.log(`${dir}/index.html ${(html.length / 1024).toFixed(0)} KB`)
}
