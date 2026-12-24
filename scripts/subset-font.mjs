// Cuts the Ethiopic font down to the letters used in the Amharic text.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import subsetFont from 'subset-font'

const source = createRequire(import.meta.url).resolve('@fontsource-variable/noto-sans-ethiopic/files/noto-sans-ethiopic-ethiopic-wght-normal.woff2')
const text = (await readFile('src/data/translations.json', 'utf8')) + 'አማርኛ'
const letters = [...new Set(text)].filter((c) => /[\u1200-\u139f]/.test(c)).join('')
const font = await readFile(source)
const small = await subsetFont(font, letters, { targetFormat: 'woff2' })
await mkdir('src/fonts', { recursive: true })
await writeFile('src/fonts/ethiopic.woff2', small)
console.log(`Ethiopic font: ${(font.length / 1024).toFixed(0)} KB -> ${(small.length / 1024).toFixed(0)} KB, ${letters.length} letters`)
