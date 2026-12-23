// Writes the whole site to dist/ as plain HTML: one file for each page and language.
import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as en from '../content/en.mjs'
import * as es from '../content/es.mjs'
import { pictures } from '../content/cards.mjs'
import * as guidesEn from '../content/guides/en.mjs'
import * as guidesEs from '../content/guides/es.mjs'
import { guides } from '../content/guides/cards.mjs'
import { guideListPage, guidePage } from '../templates/guides.mjs'
import { homePage } from '../templates/home.mjs'
import { legalPage, notFoundPage } from '../templates/legal.mjs'
import { SITE } from '../templates/shared.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'dist')
const texts = [en, es]

/** Stops the build when one language misses a text that the other has. */
function sameShape(a, b, path) {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b))
    throw new Error(`${path} differs between en.mjs and es.mjs`)
  if (typeof a !== 'object') {
    if (a === '' || b === '') throw new Error(`${path} is empty`)
    return
  }
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (!(key in a) || !(key in b))
      throw new Error(`${path}.${key} is missing in ${key in a ? 'es.mjs' : 'en.mjs'}`)
    sameShape(a[key], b[key], `${path}.${key}`)
  }
}
sameShape({ ...en }, { ...es }, 'text')
sameShape({ ...guidesEn }, { ...guidesEs }, 'guides')

// Styles and scripts carry a version in their address, so browsers never keep an old one
const hash = createHash('sha256')
for (const dir of ['css', 'js']) {
  for (const file of (await readdir(join(root, 'public', dir))).sort())
    hash.update(await readFile(join(root, 'public', dir, file)))
}
const version = hash.digest('hex').slice(0, 8)

await rm(out, { recursive: true, force: true })
await cp(join(root, 'public'), out, { recursive: true })

const write = async (path, html) => {
  const file = join(out, path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}
const fileFor = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

const pages = [{ en: '/', es: '/es' }]
for (const t of texts) await write(fileFor(t.home), homePage(t, pictures, version))

for (const name of ['privacy', 'terms', 'delete-account']) {
  const paths = { en: en.legal[name].path, es: es.legal[name].path }
  pages.push(paths)
  for (const t of texts) {
    const body = await readFile(join(root, 'content/legal', `${name}.${t.lang}.html`), 'utf8')
    await write(fileFor(paths[t.lang]), legalPage(t, name, paths, body, version))
  }
}
const guideTexts = { en: guidesEn, es: guidesEs }
const lists = { en: guidesEn.ui.path, es: guidesEs.ui.path }
pages.push(lists)
for (const t of texts)
  await write(fileFor(lists[t.lang]), guideListPage(t, guideTexts[t.lang], lists, version))
for (const guide of guides) {
  const paths = { en: guidesEn.texts[guide.id].path, es: guidesEs.texts[guide.id].path }
  pages.push(paths)
  for (const t of texts)
    await write(fileFor(paths[t.lang]), guidePage(t, guideTexts[t.lang], guide, paths, version))
}
await write('404.html', notFoundPage(en, es, version))

const alternates = (paths) =>
  [
    ['en', paths.en],
    ['es', paths.es],
    ['x-default', paths.en],
  ]
    .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${path}"/>`)
    .join('')
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.flatMap((paths) => [paths.en, paths.es].map((path) => `<url><loc>${SITE}${path}</loc>${alternates(paths)}</url>`)).join('\n')}
</urlset>
`,
)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`Built ${pages.length * 2} pages and 404.html, version ${version}`)
