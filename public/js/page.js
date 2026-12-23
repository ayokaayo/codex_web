// Draws and moves the homepage. The words come from window.PAGE, written by scripts/build.mjs.
{
  const { readings: READINGS, ui: T } = window.PAGE
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    mix = (a, b, t) => a + (b - a) * t
  const ramp = (v, a, b) => {
    const t = clamp((v - a) / (b - a))
    return t * t * (3 - 2 * t)
  }
  const root = document.documentElement,
    RATIO = 2562 / 1300
  let calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!calm) root.classList.add('cine')
  const el = (tag, cls, html = '') => {
    const e = document.createElement(tag)
    if (cls) e.className = cls
    e.innerHTML = html
    return e
  }
  // the still picture is the film's background, not its poster: Safari hides a poster before the first frame has come
  const film = (src) =>
    `<video muted loop playsinline preload="none" data-still="/a/${src}.webp" aria-hidden="true"><source src="/a/${src}.mp4" type="video/mp4"></video>`

  /* ---------- the great wheel behind the sky ---------- */
  {
    let s = ''
    for (const r of [120, 170, 226, 288, 356, 430, 486]) s += `<circle r="${r}"/>`
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * 6.2832,
        c = Math.cos(a),
        n = Math.sin(a)
      s += `<path d="M${c * 356} ${n * 356}L${c * 430} ${n * 430}"/>`
    }
    for (let i = 0; i < 88; i++) {
      const a = (i / 88) * 6.2832,
        c = Math.cos(a),
        n = Math.sin(a)
      s += `<path d="M${c * 478} ${n * 478}L${c * 486} ${n * 486}"/>`
    }
    const poly = (n, r, o) =>
      '<path d="M' +
      Array.from({ length: n }, (_, i) => {
        const a = o + (i / n) * 6.2832
        return (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1)
      }).join('L') +
      'Z"/>'
    s += poly(3, 356, -1.5708) + poly(3, 356, 1.5708) + poly(4, 288, 0.7854)
    $('#wheel').innerHTML = `<g id="wheel-lines">${s}</g>`
    let seed = 7
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let h = ''
    for (let i = 0; i < 90; i++) {
      const z = 1 + rnd() * 2.4
      h += `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 72).toFixed(1)}%;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;animation-delay:-${(rnd() * 9).toFixed(1)}s"></i>`
    }
    for (const [n, x, y, w] of [
      ['star_y', 58, 10, 3],
      ['star_b', 96, 27, 2.8],
      ['star_y', 95, 12, 3],
      ['star_b', 2, 52, 2.2],
    ])
      h += `<img src="/a/${n}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}vmax;animation-delay:-${x / 9}s">`
    $('#stars').innerHTML = h
    $('#stars2').innerHTML = h
    // the ground line above the footer, drawn by a hand that isn't quite steady
    const top = []
    for (let i = 0; i <= 80; i++) {
      const x = i * 20
      top.push([x, 74 - 34 * Math.sin((x / 1600) * 3.4 + 0.5) - 13 * Math.sin(x / 210) + (rnd() - 0.5) * 3.4])
    }
    const l = top.map((p) => p[0] + ' ' + p[1].toFixed(1)).join('L'),
      under = top
        .slice()
        .reverse()
        .map((p) => p[0] + ' ' + (p[1] + 8 + rnd() * 5).toFixed(1))
        .join('L')
    $('#ridge').innerHTML =
      `<path d="M${l}L1600 152L0 152Z" fill="#0b1331"/><path d="M${l}L${under}Z" fill="#0e0c0c"/>`
  }

  /* ---------- films play only while they are on screen ---------- */
  const plays = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting && !calm) e.target.play().catch(() => {})
        else e.target.pause()
      }),
    { rootMargin: '20% 0px' },
  )
  const lives = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting && !calm) {
          const i = e.target
          lives.unobserve(i)
          fetched(i.dataset.live).then(() => {
            if (!calm) i.src = i.dataset.live
          })
        }
      }),
    { rootMargin: '30% 0px' },
  )
  // a picture that is downloaded and ready to draw, so that it can never show half finished
  const fetched = (src, priority = 'auto') => {
    const i = new Image()
    i.fetchPriority = priority
    i.src = src
    return i
      .decode()
      .then(() => ready.add(i.src))
      .catch(() => {})
  }
  const full = (src) => new URL(src, document.baseURI).href
  const ready = new Set()
  let screenDone = false // until the first screen has arrived, nothing else is asked for
  function dress(v) {
    const src = full(v.dataset.still),
      put = () => (v.style.background = `url(${src}) 0 0/100% 100%`)
    if (ready.has(src)) return put()
    v.classList.add('late')
    fetched(src).then(() => {
      put()
      v.classList.add('came')
    })
  }

  /* ---------- pen and ink: every outline is drawn to size, so it is sharp on any screen ---------- */
  const wave = (seed, n) => {
    let s = seed * 7919 + 13
    const v = Array.from({ length: n }, () => (s = (s * 16807) % 2147483647) / 1073741823.5 - 1)
    return (t) => {
      t = (((t % 1) + 1) % 1) * n
      const i = Math.floor(t),
        f = t - i,
        k = f * f * (3 - 2 * f)
      return v[i % n] * (1 - k) + v[(i + 1) % n] * k
    }
  }
  function nib(pts, w, seed, closed) {
    // a line whose weight swells and thins like a pen's
    const n = pts.length,
      a = wave(seed, Math.max(5, Math.round(n / 9))),
      b = wave(seed + 5, Math.max(9, Math.round(n / 3.2))),
      L = [],
      R = []
    pts.forEach(([x, y], i) => {
      const p = pts[closed ? (i + n - 1) % n : Math.max(0, i - 1)],
        q = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)],
        l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
        nx = -(q[1] - p[1]) / l,
        ny = (q[0] - p[0]) / l,
        t = i / n
      const end = closed ? 1 : Math.min(1, 0.35 + Math.min(i, n - 1 - i) / 3),
        h = (w / 2) * (1 + a(t) * 0.34 + b(t) * 0.16) * end,
        d = a(t + 0.37) * w * 0.16
      L.push([(x + nx * (d + h)).toFixed(1), (y + ny * (d + h)).toFixed(1)])
      R.push([(x + nx * (d - h)).toFixed(1), (y + ny * (d - h)).toFixed(1)])
    })
    return closed ? `M${L.join('L')}ZM${R.reverse().join('L')}Z` : `M${L.join('L')}L${R.reverse().join('L')}Z`
  }
  const line = (x0, y0, x1, y1, bend = 0, step = 9) => {
    const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / step))
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n
      return [mix(x0, x1, t) + Math.sin(t * 3.1416) * bend, mix(y0, y1, t)]
    })
  }
  const oval = (cx, cy, rx, ry, n = 26) =>
    Array.from({ length: n }, (_, i) => [
      cx + rx * Math.cos((i / n) * 6.2832),
      cy + ry * Math.sin((i / n) * 6.2832),
    ])
  function frame(x, y, w, h, r, step) {
    const o = [],
      arc = (cx, cy, a) => {
        for (let i = 1; i < 5; i++) {
          const t = a + (i / 5) * 1.5708
          o.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r])
        }
      }
    o.push(...line(x + r, y, x + w - r, y, 0, step))
    arc(x + w - r, y + r, -1.5708)
    o.push(...line(x + w, y + r, x + w, y + h - r, 0, step))
    arc(x + w - r, y + h - r, 0)
    o.push(...line(x + w - r, y + h, x + r, y + h, 0, step))
    arc(x + r, y + h - r, 1.5708)
    o.push(...line(x, y + h - r, x, y + r, 0, step))
    arc(x + r, y + r, 3.1416)
    return o
  }
  const cardInk = (k) =>
    `<svg class="inkline" viewBox="0 0 416 804" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="${nib(frame(8, 8, 400, 788, 9, 12), 7, k + 3, true)}"/></svg>`
  const ringInk = (k) =>
    `<svg class="inkline" viewBox="0 0 200 200" aria-hidden="true"><path fill-rule="evenodd" d="${nib(oval(100, 100, 93, 93, 84), 6.4, k + 11, true)}"/></svg>`
  function roll(w, low, seed) {
    // the curled end of a paper roll, engraved like the hills
    const H = 46,
      e = 18,
      W = w + 44,
      y0 = 5,
      y1 = H - 5,
      m = H / 2
    let hatch = ''
    for (let x = 38, i = 0; x < W - 36; x += 8 + (i % 3), i++) {
      const l = 7 + 5 * Math.abs(Math.sin(i * 0.7)) + (i % 5 ? 0 : 4)
      hatch += nib(line(x, y1 - 2, x + 2.4, y1 - 2 - l, 1.2, 4), 1.5, (i % 40) + 1)
    }
    const curl = (cx, s) =>
      Array.from({ length: 40 }, (_, i) => {
        const t = i / 39,
          a = t * 11.4 + 1.2,
          k = 1 - t * 0.86
        return [cx + s * Math.cos(a) * 9 * k, m + Math.sin(a) * 14 * k]
      })
    const ends = [e, W - e]
      .map(
        (c, i) =>
          `<path d="M${oval(c, m, 12, m - 5).join('L')}Z" fill="#dcc48d"/><path fill-rule="evenodd" d="${nib(oval(c, m, 12, m - 5), 3, seed + i, true)}"/><path d="${nib(curl(c, i ? -1 : 1), 1.9, seed + 4 + i)}"/>`,
      )
      .join('')
    return `<svg class="roll ${low ? 'low' : 'high'}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M${e} ${y0}H${W - e}V${y1}H${e}Z" fill="#f1dfb3"/><path d="M${e} ${m + 6}H${W - e}V${y1}H${e}Z" fill="#dfc994"/><path d="${hatch}"/><path d="${nib(line(e, y0, W - e, y0), 3, seed + 1)}${nib(line(e, y1, W - e, y1), 3.4, seed + 2)}"/>${ends}</svg>`
  }
  const unroll = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('open')
          unroll.unobserve(e.target)
        }
      }),
    { rootMargin: '0px 0px -20% 0px' },
  )
  function scrolls() {
    $$('.scroll').forEach((s, k) => {
      const w = s.offsetWidth,
        h = s.offsetHeight
      if (!s.classList.contains('sheet')) {
        s.style.setProperty('--h', h + 'px')
        unroll.observe(s)
      }
      if (+s.dataset.w === w) return
      s.dataset.w = w
      $$(':scope > .roll, :scope > .edge', s).forEach((v) => v.remove())
      s.insertAdjacentHTML(
        'beforeend',
        `<div class="edge"><svg width="${w}" height="4000" viewBox="0 0 ${w} 4000" aria-hidden="true"><path d="${nib(line(2, 0, 2, 4000, 0, 14), 3, 21 + k)}${nib(line(w - 2, 0, w - 2, 4000, 0, 14), 3, 27 + k)}"/></svg></div>` +
          roll(w, false, 31 + k) +
          roll(w, true, 41 + k),
      )
    })
  }

  const sheet = $('.sheet'),
    opener = $('.opener')
  let folding = false
  function fold(open) {
    if (sheet.classList.contains('open') === open) return
    sheet.classList.toggle('open', open)
    opener.setAttribute('aria-expanded', open)
    $('span', opener).textContent = open ? T.close : T.open
    $('.inside').inert = !open
    folding = !calm
    setTimeout(
      () => {
        folding = false
        measure()
        last = -1
      },
      calm ? 0 : 1500,
    )
  }
  $('.inside').inert = true
  sheet.addEventListener('click', (e) => {
    if (e.target.closest('.opener')) fold(!sheet.classList.contains('open'))
    else if (!sheet.classList.contains('open')) fold(true)
  })
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href="#pricing"], a[href="#questions"]')) fold(true)
  })

  /* ---------- no line of one or two words, in any language or window ---------- */
  function thin(e) {
    const w = document.createTreeWalker(e, 4),
      g = document.createRange(),
      rows = []
    while (w.nextNode()) {
      const n = w.currentNode
      for (const m of n.data.matchAll(/\S+/g)) {
        if (!/[\p{L}\p{N}]/u.test(m[0])) continue
        g.setStart(n, m.index)
        g.setEnd(n, m.index + m[0].length)
        const r = g.getClientRects()[0]
        if (!r) continue
        const y = r.top + r.height / 2,
          row = rows.find((o) => Math.abs(o.y - y) < r.height * 0.5)
        if (row) row.n++
        else rows.push({ y, n: 1 })
      }
    }
    return rows.length > 1 && rows.some((r) => r.n < 3)
  }
  const TEXT = 'main h1, main h2, main h3, main p, main dt, main dd:not(:has(p)), .again, .credit'
  function tidy() {
    asking?.e.classList.add('flat')
    tidyAll()
    asking?.e.classList.remove('flat')
  } // the waiting questions are measured upright
  function tidyAll() {
    $$(TEXT).forEach((e) => {
      e.style.maxWidth = e.style.fontSize = e.style.textWrap = ''
      if (!thin(e)) return
      const full = e.offsetWidth,
        size = parseFloat(getComputedStyle(e).fontSize)
      for (const f of [1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65]) {
        if (f < 1) e.style.fontSize = size * f + 'px'
        e.style.maxWidth = ''
        e.style.textWrap = 'balance'
        if (!thin(e)) return
        e.style.textWrap = 'wrap'
        for (let k = 1; k > 0.55; k -= 0.05) {
          e.style.maxWidth = Math.floor(full * k) + 'px'
          if (!thin(e)) return
        }
      }
      e.style.maxWidth = e.style.fontSize = ''
      e.style.textWrap = 'balance'
    })
  }

  /* ---------- the reading ---------- */
  const CANDLE = `<svg class="candle" viewBox="0 0 100 210" aria-hidden="true"><defs><radialGradient id="ha"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>
<circle class="halo" cx="50" cy="42" r="150" fill="url(#ha)"/><g class="fl"><g class="in"><path d="M50 4C62 26 68 36 66 48 64 60 57 64 50 64S36 60 34 48C32 36 40 28 50 4Z" fill="#ffe23c" stroke="#0e0c0c" stroke-width="4"/><path d="M50 30C56 42 58 47 56 53 54 58 52 59 50 59S45 58 44 53C42 46 46 42 50 30Z" fill="#e2301a"/></g></g>
<path d="M50 60V78" stroke="#0e0c0c" stroke-width="4"/><path d="M34 78C40 72 60 72 66 78V160H34Z" fill="#fdeeb6" stroke="#0e0c0c" stroke-width="4"/><path d="M59 84V154M54 100V154M34 92C40 96 38 110 42 112S44 96 48 92" fill="none" stroke="#0e0c0c" stroke-width="3"/>
<path d="M14 160H86L76 178H24Z" fill="#e2301a" stroke="#0e0c0c" stroke-width="4"/><path d="M40 178H60L70 204H30Z" fill="#ffe23c" stroke="#0e0c0c" stroke-width="4"/><path d="M52 184L58 200M46 184L48 200" stroke="#0e0c0c" stroke-width="3"/></svg>`
  const BITS = {
    the_moon: ['drop_y', 'drop_r', 'drop_g', 'drop_b'],
    the_star: ['star_y', 'star_b', 'star_big'],
    the_lover: ['star_y', 'drop_r'],
    temperance: ['drop_b', 'drop_y'],
    the_chariot: ['star_y'],
    the_magician: ['drop_y', 'drop_r', 'drop_b'],
    the_hermit: ['star_b', 'star_y'],
  }
  const reading = $('#reading'),
    together = $('#together')
  let q = 0,
    stage
  let asking, wait
  const ASK_TIME = 9000
  function place(k, dir = 0) {
    // the question on show in the middle, the others waiting to either side of it
    const n = READINGS.length,
      a = asking
    a.t = 0
    a.slides.forEach((e, i) => {
      const was = e.classList.contains('on')
      e.classList.toggle('on', i === k)
      e.inert = i !== k
      e.classList.remove('left', 'right')
      if (i === k) return
      const left = was ? dir > 0 : (i - k + n) % n === n - 1
      e.classList.add(left ? 'left' : 'right')
    })
    a.marks.forEach((b, i) => {
      if (i === k) b.setAttribute('aria-current', 'true')
      else b.removeAttribute('aria-current')
      $('b', b).style.transform = `scaleX(${i === k && !a.auto ? 1 : 0})`
    })
    $('.prev span').textContent = READINGS[(k + n - 1) % n].ask
    $('.next span').textContent = READINGS[(k + 1) % n].ask
    $('.prev').setAttribute('aria-label', T.previous)
    $('.next').setAttribute('aria-label', T.next)
  }
  function turnTo(k, dir, byHand) {
    const n = READINGS.length
    k = (k + n) % n
    if (byHand) asking.auto = false
    if (k === q) return place(q)
    const e = asking.slides[k]
    e.classList.add('still')
    e.classList.remove('left', 'right')
    e.classList.add(dir > 0 ? 'right' : 'left')
    void e.offsetWidth
    e.classList.remove('still') // it comes in from the side you are turning to
    q = k
    place(k, dir)
    last = -1
    clearTimeout(wait)
    wait = setTimeout(draw, calm ? 0 : 900) // the cards below change once the turn is over
  }
  function draw() {
    const d = READINGS[q],
      many = d.cards.length > 1
    $$('video').forEach((v) => plays.unobserve(v))
    $('#asks').innerHTML = READINGS.map(
      (r, i) => `<button type="button" aria-pressed="${i === q}" data-q="${i}">${r.ask}</button>`,
    ).join('')
    if (!$('#ask')) {
      reading.innerHTML = `<section class="ask" id="ask" aria-roledescription="carousel" aria-label="${T.carousel}"><div class="slides" aria-live="polite">${READINGS.map((r, i) => `<div class="slide" data-i="${i}"><ol class="candles" aria-label="${r.cards.length > 1 ? T.candles : T.candle}">${r.cards.map((c) => `<li>${CANDLE}<span>${c.pos}</span></li>`).join('')}</ol><h2>${r.ask}</h2><p>${r.open}</p></div>`).join('')}</div>
<div class="turner"><button type="button" class="prev" data-turn="-1"><svg viewBox="0 0 30 24" aria-hidden="true"><path d="M27 12C19 11 12 13 4 12M12 4C10 7 7 10 3 12 7 14 10 17 12 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span></span></button><div class="marks">${READINGS.map((r, i) => `<button type="button" data-slide="${i}" aria-label="${r.ask}"><i><b></b></i></button>`).join('')}</div><button type="button" class="next" data-turn="1"><span></span><svg viewBox="0 0 30 24" aria-hidden="true"><path d="M3 12C11 13 18 11 26 12M18 4C20 7 23 10 27 12 23 14 20 17 18 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div></section><div id="table"></div>`
      asking = { e: $('#ask'), slides: $$('.slide'), marks: $$('.marks button'), t: 0, auto: true }
    }
    place(q)
    $('#table').innerHTML =
      `<article class="scene" id="cards" style="--n:${d.cards.length}"><div class="pinned"><div class="cardbox"><div class="orb cardmoon" aria-hidden="true"><i></i><img class="r" src="/a/moon_rays.webp" alt=""><img class="d" src="/a/moon_disc.webp" alt=""></div>
${d.cards.map((c, i) => `<div class="bits" data-c="${i}" aria-hidden="true">${bits(c.src)}</div>`).join('')}
<div class="flip"><div class="turn"><div class="face"><div class="paper">${d.cards.map((c, i) => `<div class="zoom" data-c="${i}">${film(c.src)}</div>`).join('')}</div>${cardInk(0)}<div class="light"></div></div><div class="face back" aria-hidden="true"><div class="paper"><img src="/a/back.webp" alt="" loading="lazy"></div>${cardInk(8)}</div></div></div></div>
<div class="side"><div class="steps">${d.cards.map((c, i) => `<div class="step" data-c="${i}" data-s="0"><p class="pos"><b>${c.name}</b>, ${c.pos[0].toLowerCase() + c.pos.slice(1)}</p><h3>${c.see}</h3></div>${c.notes.map((n, j) => `<div class="step" data-c="${i}" data-s="${j + 1}"><h3 class="look">${n.look}</h3><p class="sayit">${n.say}</p></div>`).join('')}`).join('')}</div>
<div class="rings">${d.cards.map((c, i) => `<div class="eyes" data-c="${i}">${c.notes.map((n, j) => `<button type="button" data-step="${j + 1}" aria-label="${n.look}" aria-pressed="false"><img src="/a/eye_${c.src}_${j}.webp" alt="" loading="lazy">${ringInk(i * 3 + j)}</button>`).join('')}</div>`).join('')}</div></div>
<nav class="deck" aria-label="${T.yourCards}">${d.cards.map((c, i) => `<button type="button" class="seg" data-card="${i}"><span>${c.name}</span><i>${'<u><b></b></u>'.repeat(4)}</i></button>`).join('')}${many ? `<button type="button" class="seg on-to" data-card="${d.cards.length}"><span>${T.allThree}</span><i><u></u></i></button>` : ''}</nav></div></article>`
    together.innerHTML = `<div class="spread">${d.cards.map((c, i) => `<div><div class="paper">${film(c.src)}</div>${cardInk(i + 4)}</div>`).join('')}</div>
<div class="scroll panel"><div class="leaf"><dl>${d.rows.map((r) => `<div><dt>${r.t}</dt><dd>${r.d}</dd></div>`).join('')}</dl></div></div>
<div class="last"><h2>${d.q}</h2><p>${d.do}</p><div class="acts"><a class="btn ink" href="https://play.google.com/store/apps/details?id=com.codextarot.app">${T.askYours}</a></div></div>`
    $('#mtitle').textContent = many ? T.wheelTitle : T.wheelTitleOne
    $('#mtext').textContent = many ? T.wheelText : T.wheelTextOne
    const e = $('#cards')
    stage = {
      e,
      cards: d.cards,
      card: -1,
      step: -1,
      spin: 0,
      flip: $('.flip', e),
      turn: $('.turn', e),
      light: $('.light', e),
      steps: $$('.step', e),
      eyes: $$('.eyes button', e),
      nav: $$('.seg:not(.on-to)', e),
      bars: $$('.seg:not(.on-to)', e).map((b) => $$('b', b)),
      t: 0,
      bits: $$('.bits', e).map((b) => $$('img', b)),
    }
    showCard(0, true)
    tidy()
    mine()
    wheelAt(calm && !wheelT ? 1 : clamp(wheelT / WHEEL_TIME))
    $$('video').forEach((v) => {
      plays.observe(v)
      if (screenDone) dress(v)
    })
    measure()
    candles = $$('.candles .candle')
    last = -1
  }
  function bits(src, k = 0) {
    const set = BITS[src] || []
    let s = '',
      r = 31 + k * 17
    for (let i = 0; i < 9; i++) {
      r = (r * 73 + 41) % 997
      const near = k % 2 ? -7 - (r % 9) : 102 + (r % 9),
        far = k % 2 ? 108 + (r % 52) : -14 - (r % 50),
        left = i % 4 === 1 ? near : far,
        z = 5 + (r % 7) * (set[i % set.length].startsWith('star') ? 2 : 0.9)
      s += `<img src="/a/${set[i % set.length]}.webp" alt="" style="left:${left}%;top:${6 + i * 10.5}%;width:${z.toFixed(1)}%" data-z="${(0.3 + (r % 10) / 9).toFixed(2)}">`
    }
    return s
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'),
      s = e.target.closest('[data-step]')
    if (b) {
      asking.auto = false
      clearTimeout(wait)
      q = +b.dataset.q
      draw()
      $('#ask').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
    }
    const tn = e.target.closest('[data-turn]'),
      sl = e.target.closest('[data-slide]')
    if (tn) turnTo(q + +tn.dataset.turn, +tn.dataset.turn, true)
    if (sl) turnTo(+sl.dataset.slide, +sl.dataset.slide > q ? 1 : -1, true)
    if (s) setStep(stage.step === +s.dataset.step ? 0 : +s.dataset.step)
    const c = e.target.closest('[data-card]')
    if (c) goCard(+c.dataset.card)
  })
  // the cards play by themselves while they are on screen: the whole card, its three details, then the next card
  const readTime = (s) => {
    const e = s.steps.find((e) => +e.dataset.c === s.card && +e.dataset.s === s.step)
    return 2600 + e.textContent.trim().split(/\s+/).length * 215
  }
  function play(dt) {
    const s = stage,
      r = s.e.getBoundingClientRect(),
      on = !calm && !document.hidden && r.top < vh * 0.25 && r.bottom > vh * 0.8
    if (on) {
      s.t += dt
      s.need ||= readTime(s)
      if (s.t >= s.need) {
        const n = s.cards.length
        if (s.step < 3) setStep(s.step + 1)
        else if (n > 1) showCard((s.card + 1) % n)
        else setStep(0)
      }
    }
    const f = clamp(s.t / (s.need || 1))
    s.bars.forEach((bs, c) =>
      bs.forEach((b, i) => {
        const v =
          c < s.card || (c === s.card && i < s.step) ? 1 : c === s.card && i === s.step ? (calm ? 1 : f) : 0
        if (b.v !== v) {
          b.v = v
          b.style.transform = `scaleX(${v.toFixed(3)})`
        }
      }),
    )
    const a = asking,
      ar = a.e.getBoundingClientRect() // the questions turn too, until someone chooses one
    if (a.auto && !calm && !document.hidden && ar.top < vh * 0.3 && ar.bottom > vh * 0.75) {
      a.t += dt
      $('b', a.marks[q]).style.transform = `scaleX(${clamp(a.t / ASK_TIME).toFixed(3)})`
      if (a.t > ASK_TIME) turnTo(q + 1, 1)
    }
  }
  function goCard(k) {
    if (k >= stage.cards.length)
      return together.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
    if (k === stage.card) setStep(0)
    else showCard(k)
  }
  document.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (d && document.activeElement.closest('#ask')) turnTo(q + d, d, true)
    if (d && document.activeElement.closest('#cards')) {
      const k = clamp(stage.card + d, 0, stage.cards.length - 1)
      goCard(k)
      const b = stage.nav[k]
      if (b && document.activeElement.closest('.deck')) b.focus({ preventScroll: true })
    }
  })
  let tx = 0,
    ty = 0,
    tz
  document.addEventListener(
    'touchstart',
    (e) => {
      tz = e.target.closest('#cards, #ask')
      tx = tz ? e.touches[0].clientX : 0
      ty = e.touches[0].clientY
    },
    { passive: true },
  )
  document.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - tx,
        dy = e.changedTouches[0].clientY - ty,
        k = stage.card - Math.sign(dx)
      if (tx && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (tz.id === 'ask') turnTo(q - Math.sign(dx), -Math.sign(dx), true)
        else if (k >= 0 && k < stage.cards.length) goCard(k)
      }
    },
    { passive: true },
  )
  function showCard(k, first) {
    const s = stage
    if (s.card === k) return
    const back = k < s.card && !(k === 0 && s.card === s.cards.length - 1 && s.cards.length > 2)
    s.card = k
    s.step = -1
    s.nav.forEach((b, i) => {
      if (i === k) b.setAttribute('aria-current', 'true')
      else b.removeAttribute('aria-current')
    })
    const swap = () => {
      $$('.zoom, .bits, .eyes', s.e).forEach((e) => e.classList.toggle('on', +e.dataset.c === s.card))
      s.light.style.opacity = s.cards.length > 1 ? [1, 0.88, 0.7][s.card] : 0.8
    }
    clearTimeout(s.wait)
    if (first || calm) swap()
    else {
      s.spin += back ? 360 : -360
      s.turn.style.transform = `rotateY(${s.spin}deg)`
      s.wait = setTimeout(swap, 520)
    } // the picture changes while the back is showing
    setStep(0)
  }
  function setStep(k) {
    const s = stage
    s.t = 0
    s.need = 0
    if (s.step === k) return
    s.step = k
    const n = k ? s.cards[s.card].notes[k - 1] : null,
      z = n ? 1.95 : 1
    const px = n ? clamp(50 - n.x * 100 * z, 100 - 100 * z, 0) : 0,
      py = n ? clamp(46 - n.y * 100 * z, 100 - 100 * z, 0) : 0
    $$('.zoom', s.e).forEach((e, i) => {
      if (i === s.card) e.style.transform = `translate(${px}%,${py}%) scale(${z})`
      else
        setTimeout(() => {
          if (i !== s.card) e.style.transform = ''
        }, 520)
    })
    s.light.style.setProperty('--lx', (n ? n.x * 100 * z + px : 50) + '%')
    s.light.style.setProperty('--ly', (n ? n.y * 100 * z + py : 38) + '%')
    s.steps.forEach((e) => e.classList.toggle('on', +e.dataset.c === s.card && +e.dataset.s === k))
    s.eyes.forEach((e) =>
      e.setAttribute('aria-pressed', +e.parentElement.dataset.c === s.card && +e.dataset.step === k),
    )
  }

  /* ---------- the wheel of 78 ---------- */
  const FILES = {
    the_lover: 6,
    the_chariot: 7,
    the_hermit: 9,
    the_star: 17,
    the_moon: 18,
    the_magician: 1,
    temperance: 14,
  }
  const WHEEL_TIME = 11000,
    INNER = 150000,
    OUTER = 240000
  let turned = 0 // one full turn of each ring, in milliseconds
  let wheelGo = false,
    wheelT = 0,
    rest = null,
    lastScroll = 0
  const cue = $('#cue')
  addEventListener(
    'scroll',
    () => {
      lastScroll = performance.now()
    },
    { passive: true },
  )
  function wheelWaits() {
    // the wheel stands empty until you scroll once more; that one scroll lays out every card
    const Y = scrollY,
      top = M.man.top,
      way = M.man.h - vh
    if (Y < top - vh) {
      rest = null
      wheelGo = false
      if (wheelT) {
        wheelT = turned = 0
        wheelAt(0)
      }
      return
    } // back above it: empty again
    if (wheelGo) return
    if (Y > top + way + vh) {
      wheelGo = true
      wheelT = WHEEL_TIME
      wheelAt(1)
      return
    }
    if (Y < top - vh * 0.08) {
      rest = null
      return
    }
    if (rest === null && performance.now() - lastScroll > 140) rest = Y
    if ((rest !== null && Y > rest + 6) || Y > top + way * 0.6) wheelGo = true
    else if (rest !== null && Y < rest) rest = Y
  }
  const ring = $('#ring'),
    wheel = []
  let D = 600,
    ties
  ring.innerHTML = `<div class="disc"></div><svg viewBox="0 0 1000 1000" aria-hidden="true"><defs><path id="orbit" d="M500 500m-195 0a195 195 0 1 1 390 0a195 195 0 1 1-390 0"/></defs><g class="lines" stroke-width="1.6"><circle cx="500" cy="500" r="384"/><circle cx="500" cy="500" r="216"/><circle cx="500" cy="500" r="186"/><g class="spin"><text textLength="1210" lengthAdjust="spacing"><textPath href="#orbit">QVOD EST SVPERIVS EST SICVT QVOD EST INFERIVS ✶</textPath></text></g></g><g id="ties"></g></svg>`
  for (let i = 0; i < 77; i++) {
    const maj = i < 21,
      k = maj ? i : i - 21,
      c = el('div', 'c ' + (maj ? 'maj' : 'min')),
      b = el('b')
    c.append(b)
    ring.append(c)
    const a = maj ? ((k - 1) / 21) * 6.2832 - 1.5708 : ((k + 0.5) / 56) * 6.2832 - 2.3562,
      cols = maj ? 11 : 14,
      rows = maj ? 2 : 4
    b.style.background = `url(/a/${maj ? 'majors' : 'minors'}.webp) ${((k % cols) / (cols - 1)) * 100}% ${(Math.floor(k / cols) / (rows - 1)) * 100}%/${cols * 100}% ${rows * 100}%`
    wheel.push({ e: c, b, a, maj, k, r: maj ? 0.3 : 0.44, own: -1 })
  }
  ring.append(el('div', 'world', film('the_world')))
  // the 78 small pictures are fetched when the wheel is about two screens away
  ring.classList.add('far')
  const near = new IntersectionObserver(
    (es) => {
      if (!es.some((e) => e.isIntersecting)) return
      ring.classList.remove('far')
      near.disconnect()
    },
    { rootMargin: '200% 0px' },
  )
  near.observe(ring)
  ring.setAttribute('role', 'img')
  ring.setAttribute('aria-label', T.wheelLabel)
  function mine() {
    wheel.forEach((w) => {
      if (w.own >= 0) w.b.style.background = w.bg
      w.own = -1
      w.e.style.zIndex = ''
      w.e.classList.remove('mine')
    })
    const cs = READINGS[q].cards
    cs.forEach((c, i) => {
      const w = wheel[FILES[c.src]]
      w.own = i
      w.of = cs.length
      w.bg = w.b.style.background
      w.b.style.background = `url(/a/${c.src}.webp) 0 0/100% 100%`
      w.e.classList.add('mine')
    })
    ties = cs.map((c) => {
      const a = wheel[FILES[c.src]].a
      return [500 + 218 * Math.cos(a), 500 + 218 * Math.sin(a)]
    })
    $('#ties').innerHTML =
      cs.length > 1
        ? `<path class="tie" pathLength="1" d="M${ties.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L')}Z"/>`
        : `<path class="tie" pathLength="1" d="M500 500L${ties[0].join(' ')}"/>`
  }
  function wheelAt(p) {
    const wide = innerWidth > 860
    const swing = (1 - ramp(p, 0.02, 0.95)) * -0.9,
      inner = swing + (turned / INNER) * 6.28318,
      outer = -swing - (turned / OUTER) * 6.28318 // the major cards go clockwise, the suits the other way and slower
    wheel.forEach((w) => {
      let t,
        x,
        y,
        rot,
        sc = 1,
        o = 1
      const A = w.a + (w.maj || w.own >= 0 ? inner : outer),
        X = Math.cos(A) * w.r * D,
        Y = Math.sin(A) * w.r * D,
        deg = A * 57.2958 + 90
      if (w.own >= 0) {
        const at = 0.01 + w.own * 0.05
        t = ramp(p, at, at + 0.2)
        x = mix((w.own - (w.of - 1) / 2) * D * 0.3, X, t)
        y = mix(D * (wide ? -0.8 : -0.58), Y, t)
        rot = mix(0, deg, t)
        sc = mix(0.7, 0.36, t)
        o = clamp(t * 6)
        w.e.style.zIndex = 4
      } else {
        const at = w.maj ? 0.16 + (w.k / 21) * 0.24 : 0.4 + (w.k / 56) * 0.28
        t = ramp(p, at, at + 0.16)
        const back = 1 - t
        x = X * t + Math.cos(A + 1.6) * back * D * 0.18
        y = Y * t + Math.sin(A + 1.6) * back * D * 0.18
        rot = deg - back * 150
        sc = 0.35 + 0.65 * t
        o = clamp(t * 2.4)
      }
      w.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`
      w.e.style.opacity = o
    })
    $('.lines', ring).style.opacity = 0.8 // the letters and the World are there from the start
    $('#ties').setAttribute('transform', `rotate(${(inner * 57.2958).toFixed(2)} 500 500)`)
    $('.tie', ring).style.strokeDashoffset = 1 - ramp(p, 0.7, 0.9)
    cue.classList.toggle('gone', p > 0)
  }

  /* ---------- time of day ---------- */
  let M = {},
    vh = innerHeight,
    vw = innerWidth
  const box = (s) => {
    const r = $(s).getBoundingClientRect()
    return { top: r.top + scrollY, h: r.height }
  }
  // the moon, and later the sun, gets the open sky between the words and the Hermit, and he points his stick at it
  const ARM = {
    x: -0.7108,
    y: 0.2742,
    w: 1.1746,
    px: 0.8938,
    py: 0.6419,
    tips: {
      200: [0.6133, 0.5874],
      280: [0.5284, 0.5092],
      360: [0.4435, 0.431],
      450: [0.348, 0.343],
      550: [0.2419, 0.2452],
      650: [0.1358, 0.1475],
      760: [0.0191, 0.0399],
    },
  }
  function evening() {
    // the great star takes the open sky under the headline, between the two figures and the words
    const sec = close.getBoundingClientRect(),
      sm = vw < 861,
      f = folk.getBoundingClientRect(),
      rect = (e) => {
        const r = document.createRange()
        r.selectNodeContents(e)
        return r.getBoundingClientRect()
      }
    const words = rect($('.words', close)),
      fw = f.width,
      g = sm ? 14 : 26
    const a = sm ? vw * 0.2 : f.left - sec.left + fw * 0.16,
      b = sm ? vw - 14 : Math.min(words.left - sec.left - vw * 0.05, f.left - sec.left + fw * 1.12),
      top = sm ? words.bottom - sec.top + g : g,
      end = f.top - sec.top - (sm ? 6 : 14)
    const w = Math.min(b - a, end - top, vh * 0.5),
      x = (a + b) / 2,
      yy = top + w * 0.5
    great8.style.cssText = `width:${w.toFixed(0)}px;left:${x.toFixed(0)}px;top:${yy.toFixed(0)}px`
  }
  function sky(man, words, orb) {
    const sec = man.offsetParent.getBoundingClientRect(),
      W = man.offsetWidth,
      H = man.offsetHeight,
      X = man.offsetLeft,
      Y = man.offsetTop,
      night = man === heroMan,
      sm = vw < 861
    const r = document.createRange()
    let l = 1e9,
      rt = 0,
      bt = 0
    const walk = document.createTreeWalker(words, 4)
    while (walk.nextNode()) {
      if (!walk.currentNode.data.trim()) continue
      r.selectNodeContents(walk.currentNode)
      for (const c of r.getClientRects())
        if (c.width) {
          l = Math.min(l, c.left)
          rt = Math.max(rt, c.right)
          bt = Math.max(bt, c.bottom - sec.top)
        }
    }
    const b = $('.btn', words)
    if (b) {
      l = b.getBoundingClientRect().left
      for (const p of $$('p', words)) {
        r.selectNodeContents(p)
        l = Math.min(l, r.getBoundingClientRect().left)
      }
    }
    const g = sm ? 10 : Math.max(12, vw * 0.014),
      head = $(night ? 'h1' : 'h2', words).getBoundingClientRect()
    let from, to, top, end
    if (sm) {
      from = night ? 0 : X + W
      to = night ? X : vw
      top = bt + g
      end = 1e5
    } else if (night) {
      from = 0
      to = X
      top = 12
      end = head.top - sec.top - g
    } // above the headline
    else {
      from = X + W
      to = l
      top = head.bottom - sec.top + g
      end = vh * 0.68
    } // under the headline, beside the button
    let R = Math.min((to - from) / 2 - g, (end - top) / 2, vh * (sm ? 0.135 : 0.3)),
      cx = (from + to) / 2
    if (night && !sm) {
      // as large as it can be without touching the menu above it
      const menu = $$('header a, header button, header summary')
        .map((e) => e.getBoundingClientRect())
        .filter((b) => b.width)
      cx = Math.min(vw * 0.47, to - g - R)
      while (
        R > 60 &&
        menu.some((b) => {
          const t = b.top - sec.top + (b.height - 22) / 2
          return (
            Math.hypot(Math.max(b.left - cx, 0, cx - b.right), Math.max(t - end + R, 0, end - R - t - 22)) <
            R + 9
          )
        })
      ) {
        R -= 2
        cx = Math.min(vw * 0.47, to - g - R)
      }
      top = end - 2 * R
    }
    const hx = night ? X + (ARM.x + ARM.w * ARM.px) * W : X + W - (ARM.x + ARM.w * ARM.px) * W,
      aw = ARM.w * W,
      ah = (aw * 416) / 861,
      hy = Y + ARM.y * H + ARM.py * ah,
      dx = Math.abs(cx - hx)
    const cy = Math.max(top + R, hy - dx),
      far = Math.hypot(dx, hy - cy) - R * 1.01,
      want = Math.atan2(hy - cy, dx)
    let best
    for (const k in ARM.tips) {
      const [a, b] = ARM.tips[k],
        u = (ARM.px - a) * aw,
        v = (ARM.py - b) * ah,
        d = Math.hypot(u, v)
      if (!best || d <= far) best = [k, Math.atan2(v, u)]
    }
    man.style.setProperty('--tilt', ((want - best[1]) * 57.2958).toFixed(2) + 'deg')
    const img = $('.lift', man),
      src = `/a/arm_${night ? 'night' : 'day'}_${best[0]}.webp`
    if (img.getAttribute('src') !== src) img.src = src
    return [cx / vw, cy / vh, (R * 2) / orb.offsetWidth]
  }
  function measure() {
    scrolls()
    vh = innerHeight
    vw = innerWidth
    const first = stage.e.getBoundingClientRect().top + scrollY
    M = {
      hill: hills[1].offsetHeight,
      ask: box('#ask'),
      read: first,
      dawn: box('.dawn'),
      tog: box('#together'),
      last: box('.last'),
      man: box('.mandala'),
      qa: box('.qa'),
      close: box('.close'),
      end: root.scrollHeight - vh,
    }
    const sm = vw < 861
    heroWords.style.transform = ''
    const m = sky(heroMan, $('.hero .words'), moon),
      R0 = (m[2] * moon.offsetWidth) / 2 / vw,
      asp = vw / vh
    evening()
    // the moon grows and swings left and down, then round to the right and out: scroll, x, y, radius (in window widths)
    const big = sm ? 0.4 : Math.min(0.3, 0.4 / asp),
      low = sm ? 0.6 : 0.66
    M.path = [
      [0, m[0], m[1], R0],
      sm
        ? [0.15, m[0] - 0.035, mix(m[1], low, 0.34), mix(R0, big, 0.16)]
        : [0.13, m[0] - 0.07, m[1], R0 * 1.02],
      [0.33, mix(m[0], sm ? 0.3 : 0.34, 0.72), mix(m[1], low, 0.82), mix(R0, big, 0.5)],
      [0.48, sm ? 0.36 : 0.33, low, mix(R0, big, 0.8)],
      [0.6, sm ? 0.62 : 0.54, low - 0.05, big],
      [0.75, sm ? 1.02 : 0.92, low - 0.2, big],
      [0.88, 1.1 + big, low - 0.4, big],
    ]
    $$('.cardmoon').forEach((o) => {
      const w = o.parentElement.offsetWidth
      o.style.setProperty('--s', Math.min(sm ? w + vw * 0.4 : w + vw * 0.09, sm ? vh * 0.53 : 1e4) + 'px')
    })
    D = ring.clientWidth
    wheel.forEach((w) => {
      const s = D * (w.own >= 0 ? 0.236 : w.maj ? 0.077 : 0.0465)
      w.b.style.width = s + 'px'
      w.b.style.height = s * RATIO + 'px'
    })
  }
  const close = $('.close'),
    folk = $('.folk'),
    great8 = $('.great'),
    heroWords = $('.hero .words'),
    foot = $('.orb.foot'),
    RIDGE = [
      0.511, 0.477, 0.45, 0.4, 0.409, 0.398, 0.386, 0.38, 0.38, 0.38, 0.384, 0.393, 0.405, 0.42, 0.418, 0.418,
      0.42, 0.43, 0.443, 0.461, 0.452, 0.373, 0.314, 0.218, 0.223, 0.214, 0.202, 0.2, 0.207, 0.225, 0.252,
      0.291, 0.345, 0.384, 0.334, 0.293, 0.241, 0.239, 0.223, 0.214, 0.209, 0.211, 0.22, 0.236, 0.257, 0.289,
      0.327, 0.375, 0.436, 0.514, 0.505, 0.482, 0.464, 0.448, 0.436, 0.43, 0.425, 0.423, 0.384, 0.432, 0.439,
    ] // the crest of the middle hills
  const S = Object.fromEntries(['s2', 's3', 's4', 's5'].map((k) => [k, $('.' + k)])),
    moon = $('.moon'),
    sun = $('.sun'),
    shafts = $$('.shafts'),
    hills = $$('.stage .hill'),
    fogs = $$('.stage .fog'),
    walker = $('.walker'),
    stars = $('#stars'),
    great = $('#wheel'),
    heroMan = $('.hero .hermit'),
    grain = $('.grain')
  let duskAt = 0,
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    y = scrollY,
    last = -1,
    candles
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'touch') {
        mx = e.clientX / vw - 0.5
        my = e.clientY / vh - 0.5
      }
    },
    { passive: true },
  )
  function render() {
    const reads = clamp((y - M.ask.top * 0.4) / (M.dawn.top - vh * 0.3 - M.ask.top * 0.4)) // 0 at the question, 1 when the last card leaves
    const dawn = ramp(y, M.dawn.top - vh * 0.7, M.dawn.top + vh * 0.55),
      day = ramp(y, M.dawn.top + vh * 0.35, M.tog.top + vh * 0.1)
    const to = ramp(y, M.close.top - vh * 1.12, M.close.top - vh * 0.62)
    duskAt =
      calm || Math.abs(to - duskAt) <= (tick.dt || 16) / 800
        ? to
        : duskAt + (Math.sign(to - duskAt) * (tick.dt || 16)) / 800
    if (to !== duskAt) last = -1
    const dusk = duskAt
    /* evening falls gently, also when the scroll above opens or closes */ S.s5.style.opacity = dusk
    S.s2.style.opacity = ramp(reads, 0.25, 0.95)
    S.s3.style.opacity = dawn
    S.s4.style.opacity = day
    const Y = scrollY // the moon and the sun keep exact pace with the words
    const small = vw < 861,
      K = M.path,
      sc = Math.min(Y / vh, 0.88)
    let kk = 0
    while (kk < K.length - 2 && sc > K[kk + 1][0]) kk++
    const slope = (a, b, c) => (a === b ? 0 : (b[c] - a[c]) / (b[0] - a[0])),
      P0 = K[Math.max(0, kk - 1)],
      P1 = K[kk],
      P2 = K[kk + 1],
      P3 = K[Math.min(K.length - 1, kk + 2)],
      h = P2[0] - P1[0],
      t = clamp((sc - P1[0]) / h),
      t2 = t * t,
      t3 = t2 * t
    const at = [1, 2, 3].map(
      (c) =>
        (2 * t3 - 3 * t2 + 1) * P1[c] +
        (t3 - 2 * t2 + t) * h * (kk ? slope(P0, P2, c) : slope(P1, P2, c) * 0.4) +
        (3 * t2 - 2 * t3) * P2[c] +
        (t3 - t2) * h * slope(P1, P3, c),
    ) // one smooth curve through the points
    moon.style.transform = `translate3d(${(at[0] * vw + px * -26).toFixed(1)}px,${(at[1] * vh + py * -18).toFixed(1)}px,0) scale(${((at[2] * 2 * vw) / moon.offsetWidth).toFixed(3)})`
    moon.style.visibility = sc >= 0.88 ? 'hidden' : ''
    if (!small) {
      const f = clamp((Y / vh - 0.025) / 0.11)
      heroWords.style.opacity = 1 - f
      heroWords.style.transform = Y < vh * 0.2 ? `translate3d(0,${Y.toFixed(1)}px,0)` : ''
      heroWords.style.visibility = f >= 1 ? 'hidden' : ''
    } else heroWords.style.opacity = heroWords.style.visibility = '' // the words stay put and dissolve before the moon comes down
    foot.classList.toggle('asleep', Y > M.end - Math.max(60, vh * 0.12))
    const up = clamp((Y - (M.dawn.top - vh * 0.75)) / (vh * 1.75)),
      done = ramp(Y, M.tog.top - vh * 0.35, M.tog.top + vh * 0.5)
    let sx = 0.5 * vw,
      sy = mix(1.25, 0.44, ramp(up, 0, 1)) * vh - done * vh * 1.1,
      ss = mix(0.8, 1, up)
    sy = Math.min(sy, M.last.top - Y - sun.offsetWidth * ss * 0.5 - 14) // it leaves before the closing question comes up
    close.classList.toggle('up', Y > M.close.top - vh * 0.5)
    sun.style.transform = `translate3d(${(sx + px * -30).toFixed(1)}px,${(sy + py * -20).toFixed(1)}px,0) scale(${ss.toFixed(3)})`
    sun.style.opacity = up > 0 && Y < M.qa.top ? 1 : 0
    const shine = Math.max(ramp(reads, 0.82, 1) * 0.35, dawn) * (1 - 0.55 * day) * (1 - dusk)
    shafts.forEach((s, i) => {
      s.style.opacity = (shine * (i ? 0.6 : 0.85)).toFixed(3)
      s.style.left = ((sx / vw) * 100).toFixed(1) + '%'
      s.style.top = clamp(sy, -vh * 0.2, vh * 1.1).toFixed(0) + 'px'
    })
    stars.style.opacity = Math.max(1 - ramp(reads, 0.62, 1), dusk * 0.8).toFixed(3)
    stars.classList.toggle('few', dusk > 0)
    stars.style.transform = `translate3d(${(px * -12).toFixed(1)}px,${(-y * 0.02 + py * -8).toFixed(1)}px,0)`
    grain.style.opacity = mix(0.3, 0.15, day).toFixed(3)
    great.style.opacity = (0.17 * (1 - day * (1 - dusk * 0.8))).toFixed(3)
    hills.forEach((h, i) => {
      h.style.transform = `translate3d(${(px * -(14 + i * 22)).toFixed(1)}px,${((small ? 0.5 : 1) * -(y / M.end) * i * 12).toFixed(1)}px,0)`
      h.lastElementChild.style.opacity = (ramp(dawn, 0.25, 1) * (1 - dusk * 0.55)).toFixed(3)
    })
    fogs.forEach((f, i) => {
      f.style.opacity = ([0.42, 0.34, 0.4][i] * (1 - day * 0.72) + dawn * (1 - day) * 0.2).toFixed(3)
    })
    const go = clamp((y - vh * 0.5) / (M.tog.top - vh * 0.5)),
      step = Math.sin(y / 34) // the Hermit crosses the ridge as you read
    {
      const bw = vw * 1.12,
        k = Math.max(bw / 2400, M.hill / 440),
        wx = mix(0.98, 0.1, go) * vw,
        u = clamp((wx + walker.offsetWidth / 2 - (bw - 2400 * k) / 2) / (2400 * k)) * 60,
        i = Math.min(59, Math.floor(u)),
        ry = mix(RIDGE[i], RIDGE[i + 1], u - i) * 440 * k // his feet stay behind the crest of the hill
      walker.style.transform = `translate3d(${wx.toFixed(1)}px,${(ry - walker.offsetHeight * 0.74 - Math.abs(step) * 3).toFixed(1)}px,0) rotate(${(step * 2.2).toFixed(2)}deg)`
    }
    walker.style.opacity = (ramp(y, vh * 0.45, vh * 0.9) * (1 - day)).toFixed(3)
    heroMan.style.transform = `translate3d(${(px * 16).toFixed(1)}px,${(y < vh * 1.3 ? y * 0.16 : 0).toFixed(1)}px,0)`
    folk.style.transform = `translate3d(${(px * 14).toFixed(1)}px,0,0)`
    $('.sevens').style.transform = `translate3d(${(px * -22).toFixed(1)}px,${(py * -14).toFixed(1)}px,0)`
    const cs = candles
    cs.forEach((c) => {
      const sl = c.closest('.slide'),
        i = [...c.closest('ol').children].indexOf(c.parentElement)
      c.style.setProperty('--w', i)
      c.classList.toggle(
        'lit',
        sl.classList.contains('on') && (calm || y > M.ask.top - vh * (0.42 - i * 0.1)),
      )
    })
    if (root.classList.contains('cine')) {
      const s = stage,
        r = s.e.offsetTop,
        h = s.e.offsetHeight - vh,
        inn = clamp((y - (r - vh)) / vh),
        p = (y - r) / h
      if (inn > 0 && p < 1.6) {
        const turn = 1 - ramp(inn, 0.3, 0.94)
        s.flip.style.transform = `translateY(${(turn * 12).toFixed(2)}%) rotateY(${(turn * 180 + px * 9).toFixed(2)}deg) rotateX(${(py * -6 + turn * 14).toFixed(2)}deg)`
        s.bits.forEach((set) =>
          set.forEach((b, j) => {
            const z = +b.dataset.z,
              u = p
            b.style.transform = `translate3d(${(px * z * -60).toFixed(1)}px,${((0.5 - u) * z * vh * 0.3).toFixed(1)}px,0) rotate(${(u * 40 * (j % 2 ? 1 : -1) + j * 40).toFixed(1)}deg)`
          }),
        )
      }
    }
  }

  /* ---------- dust in the light ---------- */
  const cv = $('#motes'),
    g = cv.getContext('2d')
  let dust = []
  function size() {
    cv.width = innerWidth
    cv.height = innerHeight
    dust = Array.from({ length: innerWidth < 861 ? 26 : 54 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.4 + Math.random() * 1.7,
      s: Math.random() * 6.28,
    }))
  }
  function motes(t, dy) {
    g.clearRect(0, 0, cv.width, cv.height)
    const night = 1 - +S.s4.style.opacity || 0
    g.fillStyle = night > 0.5 ? '#ffcf7a' : '#fff6cf'
    for (const m of dust) {
      m.y -= (0.00018 + dy * 0.000012) * m.z
      m.x += Math.sin(t / 2600 + m.s) * 0.00016
      if (m.y < -0.02) m.y = 1.02
      if (m.y > 1.04) m.y = -0.01
      g.globalAlpha = (0.25 + 0.5 * Math.abs(Math.sin(t / 1500 + m.s))) * (m.z / 2)
      g.beginPath()
      g.arc(m.x * cv.width, m.y * cv.height, m.z, 0, 6.29)
      g.fill()
    }
  }
  function tick(t) {
    const dt = (tick.dt = Math.min(250, t - (tick.t || t)))
    tick.t = t
    const to = scrollY,
      d = to - y
    const near = (tau) => 1 - Math.exp(-dt / tau) // the same pace on every screen
    y = calm || Math.abs(d) > vh * 2.5 ? to : y + d * near(110)
    if (Math.abs(to - y) < 0.3) y = to
    px += (mx - px) * near(325)
    py += (my - py) * near(325)
    const key = y + to * 7 + px * 1000 + py * 1000
    if (Math.abs(key - last) > 0.05) {
      last = key
      render()
    }
    play(dt)
    if (!calm) wheelWaits()
    if (calm && !wheelT) {
      wheelT = WHEEL_TIME
      wheelAt(1)
    } else if (!calm && wheelGo && scrollY < M.man.top + M.man.h && scrollY > M.man.top - vh) {
      wheelT = Math.min(WHEEL_TIME, wheelT + dt)
      turned += dt
      wheelAt(clamp(wheelT / WHEEL_TIME))
    } // the rings keep turning for as long as they are on screen
    if (!calm) motes(t, d)
    requestAnimationFrame(tick)
  }
  draw()
  size()
  requestAnimationFrame(tick)
  document.fonts.ready.then(() => {
    tidy()
    measure()
    last = -1
  })
  addEventListener('resize', () => {
    tidy()
    measure()
    wheelAt(calm && !wheelT ? 1 : clamp(wheelT / WHEEL_TIME))
    size()
    last = -1
  })
  addEventListener('load', () => {
    measure()
    last = -1
  })
  const sized = new ResizeObserver(() => {
    if (folding) return
    measure()
    last = -1
  })
  sized.observe($('main'))
  $('#still').addEventListener('click', (e) => {
    calm = !calm
    e.currentTarget.setAttribute('aria-pressed', calm)
    e.currentTarget.setAttribute('aria-label', calm ? T.play : T.pause)
    root.classList.toggle('quiet', calm)
    $$('video').forEach((v) => {
      if (calm) v.pause()
      else {
        plays.unobserve(v)
        plays.observe(v)
      }
    })
    $$('[data-live]').forEach((i) => {
      i.src = calm ? i.dataset.live.replace('.webp', '_still.webp') : i.dataset.live
    })
    if (calm) g.clearRect(0, 0, cv.width, cv.height)
    last = -1
  })
  if (calm) {
    $('#still').setAttribute('aria-label', T.play)
    $('#still').setAttribute('aria-pressed', 'true')
    root.classList.add('quiet')
  }

  /* ---------- the lantern in the dark, while the page arrives ---------- */
  const loader = $('#loader'),
    SOON = 6000, // milliseconds since the visit began: after this, the first screen is enough
    LATEST = 9000 // after this, open with whatever has come
  const pause = (ms) => new Promise((r) => setTimeout(r, ms))
  const pictures = (within) => {
    const found = new Set()
    for (const e of within.flatMap((w) => [w, ...$$('*', w)])) {
      if (e.tagName === 'IMG') found.add(e.src)
      else if (e.dataset.still) found.add(full(e.dataset.still))
      else for (const m of getComputedStyle(e).backgroundImage.matchAll(/url\("?([^")]+)/g)) found.add(m[1])
    }
    return [...found]
  }
  async function arrive() {
    const began = performance.now()
    let have = 0,
      all = 1,
      shown = 0,
      seen = began,
      over = false
    const count = (p) => p.then(() => have++)
    const byDay = [...pictures([sun, ...shafts]), ...['/a/h1_d.webp', '/a/h2_d.webp', '/a/h3_d.webp'].map(full)], // not seen before the last card
      first = pictures([$('.stage'), $('.hero'), grain, $('.scroll')]).filter((s) => !byDay.includes(s)),
      rest = [...byDay, ...pictures([$('main')])].filter((s) => !first.includes(s))
    all = first.length + rest.length + 1
    const screen = Promise.all([
        count(document.fonts.ready),
        ...first.map((s) => count(fetched(s, 'high'))),
      ]),
      whole = screen.then(() => {
        screenDone = true
        root.classList.add('day') // the day's hills, in the style sheet
        const coming = rest.map((s) => count(fetched(s, 'low')))
        $$('video').forEach(dress)
        return Promise.all(coming)
      })
    const rays = $$('.hours path', loader),
      lit = $('.lit', loader),
      halo = $('.halo', loader)
    const glow = () => {
      const now = performance.now()
      shown = over ? 1 : shown + (have / all - shown) * (1 - Math.exp((seen - now) / 95)) // the same pace on every screen
      seen = now
      rays.forEach((r, i) => r.classList.toggle('on', i < Math.round(shown * 22)))
      lit.style.opacity = 0.12 + shown * 0.88
      halo.style.opacity = 0.15 + shown * 0.75
      halo.style.transform = `translate(50vw,50svh) scale(${(0.25 + shown * 0.6).toFixed(3)})`
      loader.setAttribute('aria-valuenow', Math.round(shown * 100))
      if (!over) requestAnimationFrame(glow)
    }
    glow()
    const hold = (e) => e.preventDefault() // the page underneath stays where it is
    for (const k of ['wheel', 'touchmove']) loader.addEventListener(k, hold, { passive: false })
    await Promise.race([whole, pause(SOON - began).then(() => screen), pause(LATEST - began)])
    have = all // the lantern is at its brightest when it leaves
    // what is still on its way comes in softly, not all at once
    $$('main img, .stage img').forEach((i) => {
      if (i.complete && i.naturalWidth) return
      i.classList.add('late')
      for (const k of ['load', 'error']) i.addEventListener(k, () => i.classList.add('came'), { once: true })
    })
    const quick = performance.now() - began < 700 // everything was here already
    if (!quick) await pause(Math.max(350, 1100 - (performance.now() - began))) // the last rays light up
    over = true
    measure()
    last = -1
    // Safari can leave the fog unpainted when its pictures arrive, so it is painted once more when they are here
    screen.then(() => $$('.fog').forEach((f) => (f.style.backgroundPositionY = '0.5px')))
    await open(quick)
    loader.remove()
    root.classList.remove('wait')
    await whole
    if (performance.now() > 20000 || navigator.connection?.saveData) return // a slow connection keeps the still figures
    await ahead()
    $$('[data-live]').forEach((i) => lives.observe(i)) // the moving figures are heavy, so they come last
  }
  function open(quick) {
    const up = () => heroMan.classList.add('up')
    if (quick || calm) {
      up()
      if (quick) $('.loader-in', loader).remove() // nobody needs the lantern this time
      return loader.animate({ opacity: [1, 0] }, { duration: quick ? 350 : 700, fill: 'forwards' }).finished
    }
    // the lantern goes to the Hermit's hand, and the light opens from there
    const lamp = $('.lamp', loader),
      halo = $('.halo', loader),
      hours = $('.hours', loader),
      a = lamp.getBoundingClientRect(),
      man = $('.body', heroMan).getBoundingClientRect(),
      k = man.width / 560 / 3,
      [bx, by, bw] = window.PAGE.lantern,
      home = scrollY < vh * 0.3
    const b = home ? { x: man.left + bx * k, y: man.top + by * k, w: bw * k } : { x: a.left, y: a.top, w: a.width }
    const edge = Math.max(vw, vh) * 0.24,
      wide = Math.hypot(vw, vh) + edge,
      TRIP = home ? 900 : 0,
      OPEN = 1350,
      from = home ? 640 : 0
    hours.animate({ opacity: [1, 0] }, { duration: 500, fill: 'forwards' })
    return new Promise((done) => {
      let start
      const step = (t) => {
        start ??= t
        const at = t - start,
          m = TRIP ? ramp(at, 0, TRIP) : 1,
          o = clamp((at - from) / OPEN),
          w = mix(a.width, b.w, m),
          x = mix(a.left, b.x, m),
          yy = mix(a.top, b.y, m) - Math.sin(m * Math.PI) * vh * 0.03,
          cx = x + w * 0.5,
          cy = yy + w * 1.35
        lamp.style.transform = `translate(${x.toFixed(1)}px,${yy.toFixed(1)}px) scale(${(w / a.width).toFixed(4)})`
        halo.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) scale(0.85)`
        loader.style.setProperty('--x', cx.toFixed(1) + 'px')
        loader.style.setProperty('--y', cy.toFixed(1) + 'px')
        // Safari shows the whole page while the hole has no size, so it starts at two pixels and only when it opens
        if (o > 0) loader.classList.add('opens')
        loader.style.setProperty('--r', (2 - edge + wide * o * o * (1.6 - 0.6 * o)).toFixed(1) + 'px')
        if (o > 0.25) up()
        if (o < 1) requestAnimationFrame(step)
        else done()
      }
      requestAnimationFrame(step)
    })
  }
  // then, quietly, everything further down and the other questions, so nothing is missing later either
  async function ahead() {
    const cards = READINGS.flatMap((r) => r.cards).flatMap((c) => [
      `/a/${c.src}.webp`,
      ...c.notes.map((_, j) => `/a/eye_${c.src}_${j}.webp`),
    ])
    const later = ['/a/majors.webp', '/a/minors.webp', ...cards, ...pictures([$('footer')])]
    for (const s of new Set(later)) await fetched(s, 'low')
  }
  arrive()
}
