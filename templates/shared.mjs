// Pieces shared by every page: the head, the language menu and the footer links.
export const SITE = 'https://www.codextarot.com'
export const STORE = 'https://play.google.com/store/apps/details?id=com.codextarot.app'
export const EMAIL = 'hi@codextarot.com'
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
]

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** The home page as a link: "/" stays, "/es" stays. A section is added after it. */
export const homeLink = (t, hash = '') => `${t.home}${hash}`

/** Everything in <head>. `paths` maps each language to this page's address in it. */
export function head({
  t,
  title,
  description,
  paths,
  css,
  version,
  extra = '',
  index = true,
  shareTitle = title,
  image = `/og-${t.lang}.jpg`,
  imageAlt = t.meta.shareAlt,
}) {
  const url = SITE + (paths[t.lang] === '/' ? '/' : paths[t.lang])
  const alternates = [...LANGUAGES.map((l) => [l.code, paths[l.code]]), ['x-default', paths.en]]
  const locales = { en: 'en_GB', es: 'es_ES' }
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${
  index
    ? `<link rel="canonical" href="${url}">
${alternates.map(([code, path]) => `<link rel="alternate" hreflang="${code}" href="${SITE}${path}">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Codex Tarot">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.locale}">
${LANGUAGES.filter((l) => l.code !== t.lang)
  .map((l) => `<meta property="og:locale:alternate" content="${locales[l.code]}">`)
  .join('\n')}
<meta property="og:title" content="${esc(shareTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">`
    : '<meta name="robots" content="noindex">'
}
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#070b18">
<link rel="icon" type="image/svg+xml" href="/assets/brand/favicon.svg">
<link rel="apple-touch-icon" href="/assets/brand/icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/im-fell-double-pica-latin-400-normal.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/proza-libre-latin-400-normal.woff2" crossorigin>
<link rel="stylesheet" href="/css/fonts.css?v=${version}">
${[css]
  .flat()
  .map((file) => `<link rel="stylesheet" href="/css/${file}?v=${version}">`)
  .join('\n')}
<script src="/js/language.js?v=${version}"></script>
${extra}`
}

/** Links to this same page in every language. A click is remembered (see js/language.js). */
export const languageLinks = (t, paths) =>
  LANGUAGES.map(
    (l) =>
      `<a href="${paths[l.code]}" lang="${l.code}" hreflang="${l.code}" data-lang="${l.code}"${l.code === t.lang ? ' aria-current="true"' : ''}>${l.name}</a>`,
  ).join('')

export const languageMenu = (t, paths) =>
  `<details><summary aria-label="${t.nav.language}">${t.lang.toUpperCase()}</summary><div>${languageLinks(t, paths)}</div></details>`

export const footerInner = (t, paths) => {
  const f = t.footer
  return `<div class="foot-in">
    <p class="fell again">${f.line}</p>
    <div class="cols">
      <nav aria-label="${f.label}"><h2>${f.explore}</h2><a href="${homeLink(t, '#reading')}">${f.samples}</a><a href="${f.guidesPath}">${f.guides}</a><a href="${homeLink(t, '#wheel-of-cards')}">${t.nav.cards}</a><a href="${homeLink(t, '#questions')}">${t.nav.questions}</a><a href="${homeLink(t, '#pricing')}">${t.nav.pricing}</a></nav>
      <div><h2>${f.privacyTitle}</h2><a href="${t.legal.privacy.path}">${f.privacy}</a><a href="${t.legal['delete-account'].path}">${f.deleteData}</a><a href="${t.legal.terms.path}">${f.terms}</a></div>
      <div><h2>${f.hello}</h2><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${STORE}">Google Play</a></div>
      <div><h2>${f.languages}</h2>${languageLinks(t, paths)}</div>
    </div>
    <div class="base"><a href="#top" aria-label="${f.top}"><img src="/a/codex_logo_w.png" alt="Codex Tarot" width="134" height="64" loading="lazy"></a>
    <p class="credit"><span>${f.deck}</span> <span><a href="https://cbdtarot.com">CBD Tarot, Yoav Ben‑Dov</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/">CC BY‑NC‑SA 3.0</a></span></p><p class="credit">${f.notice.map((n) => `<span>${n}</span>`).join(' ')}</p></div>
  </div>`
}

// Vercel Web Analytics: visitor counts without cookies, as the privacy policy says.
export const analytics = '<script defer src="/_vercel/insights/script.js"></script>'
