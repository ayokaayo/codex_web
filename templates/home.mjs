import { LANTERN, loader, loaderHead } from './loader.mjs'
import { STORE, SITE, analytics, esc, footerInner, head, languageMenu } from './shared.mjs'

const paths = { en: '/', es: '/es' }

const question = ({ id, q, a }) =>
  `<div${id ? ` id="${id}"` : ''}><dt>${q}</dt><dd>${a.length > 1 ? a.map((p) => `<p>${p}</p>`).join('') : a[0]}</dd></div>`

// The three sample readings as plain text. js/page.js replaces them with the moving version,
// so search engines and visitors without JavaScript still get every word.
const samples = (t) =>
  t.readings
    .map(
      (r) => `<section class="plain"><h2>${r.ask}</h2><p>${r.open}</p>
${r.cards.map((c) => `<h3>${c.name}, ${c.pos[0].toLowerCase() + c.pos.slice(1)}</h3><p>${c.see}.</p>${c.notes.map((n) => `<p>${n.look} ${n.say}</p>`).join('')}`).join('\n')}
<dl>${r.rows.map((x) => `<dt>${x.t}</dt><dd>${x.d}</dd>`).join('')}</dl><p>${r.q} ${r.do}</p></section>`,
    )
    .join('\n')

const structured = (t) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Codex Tarot',
      url: `${SITE}/`,
      logo: `${SITE}/assets/brand/icon.png`,
      email: 'hi@codextarot.com',
      sameAs: [STORE],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'Codex Tarot',
      url: `${SITE}/`,
      inLanguage: ['en', 'es'],
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'MobileApplication',
      '@id': `${SITE}/#app`,
      name: 'Codex Tarot',
      description: t.meta.appDescription,
      operatingSystem: 'Android',
      applicationCategory: 'LifestyleApplication',
      inLanguage: t.lang,
      url: `${SITE}${paths[t.lang]}`,
      installUrl: STORE,
      image: `${SITE}/og-${t.lang}.jpg`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': `${SITE}/#organization` },
    },
  ],
})

/** @param pictures see content/cards.mjs */
export function homePage(t, pictures, version) {
  const readings = t.readings.map((r, i) => ({
    ...r,
    cards: r.cards.map((c, j) => ({
      ...c,
      src: pictures[i][j].src,
      notes: c.notes.map((n, k) => ({ ...n, x: pictures[i][j].eyes[k][0], y: pictures[i][j].eyes[k][1] })),
    })),
  }))
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c')
  const extra = `<link rel="preload" as="image" href="/a/hermit_night_still.webp" fetchpriority="high">
<script type="application/ld+json">${json(structured(t))}</script>
${loaderHead}`
  return `<!doctype html>
<html lang="${t.lang}">
<head>
${head({ t, title: t.meta.title, description: t.meta.description, paths, css: 'home.css', version, extra, shareTitle: t.meta.shareTitle })}
</head>
<body>
${loader(t.ui.loading)}
<div class="stage" aria-hidden="true">
  <i class="sky s1"></i><i class="sky s2"></i><i class="sky s3"></i><i class="sky s4"></i><i class="sky s5"></i>
  <svg class="wheel" viewBox="-500 -500 1000 1000" id="wheel"></svg>
  <div class="stars" id="stars"></div>
  <img class="shafts a" src="/a/rays.webp" alt="" fetchpriority="low"><img class="shafts b" src="/a/rays.webp" alt="" fetchpriority="low">
  <div class="orb moon"><i></i><img class="r" src="/a/moon_rays.webp" alt=""><img class="d" src="/a/moon_disc.webp" alt=""><img class="d k" src="/a/moon_shut.webp" alt=""></div>
  <div class="orb sun"><i></i><img class="r" src="/a/sun_rays.webp" alt="" fetchpriority="low"><img class="d" src="/a/sun_disc.webp" alt=""><img class="d k" src="/a/sun_blink.webp" alt=""></div>
  <div class="hill h1"><b></b><b></b></div>
  <div class="fog f1"></div>
  <div class="hill h2"><div class="walker"><i></i><img src="/a/hermit_night_still.webp" alt=""></div><b></b><b></b></div>
  <div class="fog f2"></div>
  <div class="hill h3"><b></b><b></b></div>
  <div class="fog f3"></div>
</div>
<canvas id="motes" aria-hidden="true"></canvas>

<main id="top">
<section class="hero">
  <header>
    <a href="#top" aria-label="${t.nav.home}"><img src="/a/codex_logo_w.png" alt="Codex Tarot" width="100" height="48"></a>
    <nav aria-label="${t.nav.label}"><a href="#wheel-of-cards">${t.nav.cards}</a><a href="#questions">${t.nav.questions}</a><a href="#pricing">${t.nav.pricing}</a></nav>
    <div class="right">
      ${languageMenu(t, paths)}
      <a class="btn small" href="${STORE}">${t.nav.getApp}</a>
    </div>
  </header>
  <div class="hermit"><i class="glow"></i><svg class="edge-of-lamp" viewBox="-12 330 40 380" aria-hidden="true"><path d="M22 344C5 354-4 366-7 378-8 388-7 396-1 402-4 440-1 500-3 560-2 610-4 660-2 692L22 700Z"/></svg><img class="body" src="/a/hermit_night_still.webp" data-live="/a/hermit_night.webp" fetchpriority="high" alt="${esc(t.hero.hermitAlt)}"><div class="arm"><img class="lift" src="/a/arm_night_360.webp" alt=""></div></div>
  <div class="words">
    <h1>${t.hero.title.map((l) => `<span>${l}</span>`).join(' ')}</h1>
    <p>${t.hero.intro}</p>
    <div class="asks" id="asks"></div>
  </div>
  <div class="fog ground"></div>
</section>
<div id="reading">${samples(t)}</div>
<section class="dawn" aria-hidden="true"></section>
<section class="together" id="together"></section>
<section class="mandala" id="wheel-of-cards">
  <div class="pin">
    <div class="say"><h2 id="mtitle">${t.ui.wheelTitle}</h2><p id="mtext">${t.ui.wheelText}</p><p id="cue">${t.wheelCue}</p></div>
    <div class="ring" id="ring"></div>
  </div>
</section>
<section class="qa" id="questions">
  <div class="scroll sheet"><div class="leaf">
    <div class="front"><h2>${t.questions.title}</h2><p>${t.questions.intro}</p>
    <button type="button" class="opener" aria-expanded="false" aria-controls="answers"><span>${t.ui.open}</span><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 3C11 11 13 18 12 26M4 18C7 20 10 23 12 27 14 23 17 20 20 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>
    <div class="fold" id="answers"><div class="inside">
    <dl>${t.questions.items.map(question).join('')}</dl>
    </div></div>
  </div></div>
</section>
<section class="close">
  <div class="words"><h2>${t.closing.title}</h2><a class="btn" href="${STORE}">${t.closing.button}</a><p>${t.closing.note}</p></div>
  <div class="sevens" aria-hidden="true"><img src="/a/star_y.webp" alt="" style="left:3%;top:7%;width:3.4vmax;animation-delay:-0.33s"><img src="/a/star_b.webp" alt="" style="left:5%;top:33%;width:2.6vmax;animation-delay:-0.55s"><img src="/a/star_b.webp" alt="" style="left:43%;top:8%;width:3vmax;animation-delay:-4.77s"><img src="/a/star_y.webp" alt="" style="left:47%;top:62%;width:2.6vmax;animation-delay:-5.0s"><img src="/a/star_y.webp" alt="" style="left:66%;top:11%;width:2.8vmax;animation-delay:-7.33s"><img src="/a/star_b.webp" alt="" style="left:91%;top:8%;width:3.2vmax;animation-delay:-10.11s"><img src="/a/star_y.webp" alt="" style="left:87%;top:66%;width:2.6vmax;animation-delay:-9.66s"></div>
  <div class="great" aria-hidden="true"><i></i><img class="g" src="/a/star_big.webp" alt="" loading="lazy"></div>
  <img class="folk" loading="lazy" src="/a/folk_still.webp" data-live="/a/folk.webp" alt="${esc(t.closing.folkAlt)}">
</section>
</main>
<footer>
  <svg class="ridge" viewBox="0 0 1600 150" preserveAspectRatio="none" aria-hidden="true" id="ridge"></svg>
  <div class="below" aria-hidden="true"><svg class="wheel" viewBox="-500 -500 1000 1000"><use href="#wheel-lines"/></svg><div class="stars" id="stars2"></div><div class="orb foot"><i></i><img class="r" src="/a/moon_rays.webp" alt="" loading="lazy"><img class="d" src="/a/moon_disc.webp" alt="" loading="lazy"><img class="d half" src="/a/moon_half.webp" alt="" loading="lazy"><img class="d shut" src="/a/moon_shut.webp" alt="" loading="lazy"></div></div>
  ${footerInner(t, paths)}
</footer>
<button type="button" id="still" aria-pressed="false" aria-label="${t.ui.pause}"></button>
<div class="grain" aria-hidden="true"></div>
<script>window.PAGE=${json({ readings, ui: t.ui, lantern: LANTERN })}</script>
<script src="/js/page.js?v=${version}"></script>
${analytics}
</body>
</html>
`
}
