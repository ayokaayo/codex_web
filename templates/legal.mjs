import { analytics, footerInner, head, homeLink, languageMenu, STORE } from './shared.mjs'

// Keeps the last three words of a paragraph together, so no line ends up with one or two
const joinEnd = (html) =>
  html.replace(/(\S+) (\S+) ([^\s<>]+)(?=(?:<\/(?:a|strong)>\.?)?<\/(?:p|li)>)/g, (all, a, b, c) =>
    /[<>]/.test(a + b) ? all : `${a}\u00a0${b}\u00a0${c}`,
  )

export const top = (t, paths) => `<header>
  <a href="${t.home}" aria-label="${t.nav.home}"><img src="/a/codex_logo_w.png" alt="Codex Tarot" width="100" height="48"></a>
  <nav aria-label="${t.nav.label}"><a href="${homeLink(t, '#wheel-of-cards')}">${t.nav.cards}</a><a href="${homeLink(t, '#questions')}">${t.nav.questions}</a><a href="${homeLink(t, '#pricing')}">${t.nav.pricing}</a></nav>
  <div class="right">${languageMenu(t, paths)}<a class="btn small" href="${STORE}">${t.nav.getApp}</a></div>
</header>`

const page = (t, paths, version, meta, main) => `<!doctype html>
<html lang="${t.lang}">
<head>
${head({ t, paths, css: 'pages.css', version, ...meta })}
</head>
<body id="top">
${top(t, paths)}
<main>
${main}
</main>
<footer>
  ${footerInner(t, paths)}
</footer>
${analytics}
</body>
</html>
`

/** Privacy, terms and delete-account. `body` is the text in content/legal. */
export function legalPage(t, name, paths, body, version) {
  const p = t.legal[name]
  return page(
    t,
    paths,
    version,
    { title: `${p.title} | Codex Tarot`, description: p.description },
    `<article>
<h1>${p.title}</h1>
${joinEnd(`<p class="lead">${p.subtitle}</p>`)}
${joinEnd(body)}</article>
<p class="back"><a href="${t.home}">${t.legal.back}</a></p>`,
  )
}

/** One page for every wrong address, in both languages. */
export function notFoundPage(en, es, version) {
  const part = (t) => `<section lang="${t.lang}"><h1>${t.notFound.title}</h1>
${joinEnd(`<p>${t.notFound.text}</p>`)}
<p><a class="btn" href="${t.home}">${t.legal.back}</a></p></section>`
  return page(
    en,
    { en: '/', es: '/es' },
    version,
    { title: 'Page not found | Codex Tarot', description: en.notFound.text, index: false },
    `<div class="lost"><img src="/a/moon_disc.webp" alt="" width="180" height="180">${part(en)}${part(es)}</div>`,
  )
}
