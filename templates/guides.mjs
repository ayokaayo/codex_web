// The card guides: one page for each card, and the page that lists them all.
import { guides } from '../content/guides/cards.mjs'
import { SITE, STORE, analytics, esc, footerInner, head, homeLink } from './shared.mjs'
import { top } from './legal.mjs'

const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')

const ink = (name) => `<img class="ink" src="/a/ink_${name}.svg" alt="">`
const card = (src, { alt = '', size = 'small', eager = false } = {}) =>
  `<span class="card"><img src="/a/${size === 'small' ? 'small_' : ''}${src}.webp" alt="${esc(alt)}" width="${size === 'small' ? 400 : 800}" height="${size === 'small' ? 788 : 1576}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>${ink('card')}</span>`

const page = (t, paths, version, meta, main) => `<!doctype html>
<html lang="${t.lang}">
<head>
${head({ t, paths, css: ['pages.css', 'guides.css'], version, ...meta })}
</head>
<body id="top" class="guides">
${top(t, paths)}
<main>
${main}
</main>
<footer>
  ${footerInner(t, paths)}
</footer>
<script src="/js/guides.js?v=${version}" defer></script>
${analytics}
</body>
</html>
`

const crumbs = (g, last) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Codex Tarot', item: SITE + g.home },
    { '@type': 'ListItem', position: 2, name: g.ui.crumb, item: SITE + g.ui.path },
    ...(last ? [{ '@type': 'ListItem', position: 3, name: last.name, item: SITE + last.path }] : []),
  ],
})
const script = (graph) =>
  `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>`

const night = `<div class="backdrop" aria-hidden="true"><div class="scenery"><i class="hill far"></i><i class="fog high"></i><i class="hill rear"></i><i class="fog"></i><i class="hill front"></i></div></div>`

const tiles = (g, ids) =>
  `<ul class="tiles">${ids
    .map(
      (id) =>
        `<li><a href="${g.texts[id].path}">${card(id)}<b class="fell">${g.names[id]}</b><span>${g.texts[id].line}</span></a></li>`,
    )
    .join('')}</ul>`

/** The three cards that follow in the deck, without the ones the page already links to. */
const nextCards = (id, beside) => {
  const ids = guides.map((x) => x.id)
  const at = ids.indexOf(id)
  return [...ids.slice(at + 1), ...ids.slice(0, at)].filter((x) => !beside.includes(x)).slice(0, 3)
}

/** @param t the site's texts @param g the guides' texts in the same language */
export function guidePage(t, g, { id, looks, beside }, paths, version) {
  const c = g.texts[id]
  const name = g.names[id]
  const url = SITE + c.path
  const image = `/og/${id}.jpg`
  const extra = `<link rel="preload" as="image" href="/a/${id}.webp" fetchpriority="high">
${script([
  {
    '@type': 'Article',
    '@id': `${url}#guide`,
    headline: c.h1,
    description: c.description,
    inLanguage: t.lang,
    mainEntityOfPage: url,
    image: [SITE + image, `${SITE}/a/${id}.webp`],
    author: { '@type': 'Organization', name: 'Codex Tarot', url: `${SITE}/` },
    publisher: { '@id': `${SITE}/#organization` },
  },
  crumbs({ ...g, home: t.home }, { name, path: c.path }),
])}`
  const neighbour = (other, i) => {
    const pair = `<span class="pair">${card(id)}${card(other)}</span>`
    const title = `${name} + ${g.names[other]}`
    const linked = g.texts[other]
    return `<li>${pair}<div><h3>${linked ? `<a href="${linked.path}">${title}</a>` : title}</h3><p>${c.beside[i]}</p></div></li>`
  }
  return page(
    t,
    paths,
    version,
    { title: c.title, description: c.description, extra, shareTitle: c.h1, image, imageAlt: c.alt },
    `<article>
<div class="night">${night}
<div class="study">
  <div class="table"><div class="hold" data-looks="${esc(json(looks))}">${card(id, { alt: c.alt, size: 'large', eager: true })}<i class="lamp"></i></div></div>
  <div class="told">
    <div class="opening">
      <p class="crumb"><a href="${g.ui.path}">${g.ui.crumb}</a></p>
      <h1>${c.h1}</h1>
      <p class="answer">${c.answer}</p>
    </div>
    <h2 class="unseen">${g.ui.eyes}</h2>
    ${c.looks
      .map(
        (l, i) => `<section class="look" data-look="${i}">
      <span class="crop"><img src="/a/look_${id}_${i}.webp" alt="" width="1040" height="780" loading="lazy">${ink('look')}</span>
      <h3>${l.look}</h3>
      <p>${l.say}</p>
    </section>`,
      )
      .join('\n    ')}
  </div>
</div>
</div>
<div class="day">
<section class="sides">
  <h2 class="unseen">${g.ui.sides}</h2>
  <div class="halves"><div class="lit"><h3>${g.ui.light}</h3><p>${c.light}</p></div><div class="dim"><h3>${g.ui.shadow}</h3><p>${c.shadow}</p></div></div>
  <p class="fell wide">${g.ui.sidesNote}</p>
</section>
<section class="asked wide">
  <h2>${g.ui.asked}</h2>
  ${c.asked.map((x) => `<div class="row"><h3>${x.q}</h3><p>${x.a}</p></div>`).join('\n  ')}
</section>
<section class="beside wide">
  <h2>${g.ui.beside}</h2><p class="under">${g.ui.besideNote}</p>
  <ul>${beside.map(neighbour).join('\n  ')}</ul>
</section>
<section class="history wide">
  <h2>${g.ui.history}</h2>
  <div>${c.history.map((p) => `<p>${p}</p>`).join('')}</div>
</section>
<section class="end">
  <h2>${c.question}</h2>
  <p>${c.act}</p>
  <p class="go"><a class="btn dark" href="${STORE}">${g.ui.ask}</a><a href="${homeLink(t, '#reading')}">${g.ui.samples}</a></p>
  <div class="sunrise" aria-hidden="true"><i class="sun"><img src="/a/sun_rays.webp" alt="" loading="lazy"><img src="/a/sun_disc.webp" alt="" loading="lazy"></i><i class="hill far"></i><i class="hill rear"></i><i class="hill front"></i></div>
</section>
</div>
</article>
<nav class="more" aria-labelledby="more"><div><h2 id="more">${g.ui.more}</h2><p><a href="${g.ui.path}">${g.ui.all}</a></p></div>
${tiles(g, nextCards(id, beside))}</nav>`,
  )
}

/** The page that lists every guide. */
export function guideListPage(t, g, paths, version) {
  return page(
    t,
    paths,
    version,
    {
      title: g.ui.title,
      description: g.ui.description,
      extra: script([crumbs({ ...g, home: t.home })]),
      shareTitle: g.ui.h1,
    },
    `<div class="night list">${night}
<div class="wide"><h1>${g.ui.h1}</h1><p class="answer">${g.ui.intro}</p>
${tiles(
  g,
  guides.map((x) => x.id),
)}</div></div>`,
  )
}
