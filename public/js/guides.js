// Moves the lamplight over the card to the detail that is being read.
;(function () {
  const hold = document.querySelector('.hold')
  if (!hold || !('IntersectionObserver' in window)) return
  const spots = JSON.parse(hold.dataset.looks)
  const looks = [...document.querySelectorAll('.look')]
  const light = (i) => {
    hold.classList.toggle('near', i >= 0)
    looks.forEach((l, k) => l.classList.toggle('on', k === i))
    if (i < 0) return
    hold.style.setProperty('--lx', `${spots[i][0] * 100}%`)
    hold.style.setProperty('--ly', `${spots[i][1] * 100}%`)
  }
  // Only the middle of the window counts, so one detail is lit at a time
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) light(e.target.dataset.look ? Number(e.target.dataset.look) : -1)
      }),
    { rootMargin: '-50% 0px -49% 0px' },
  )
  document.querySelectorAll('.opening, .look').forEach((el) => seen.observe(el))
  document.documentElement.classList.add('lamplit')
})()

// Sets line breaks so that no line is left with one or two words. The style sheet already
// balances the text; this steps in where it still leaves a short line, at any window size.
;(function () {
  const LEAST = 3
  const pen = document.createElement('canvas').getContext('2d')
  const texts = [
    ...document.querySelectorAll(
      'main :is(h1, h2:not(.unseen), h3, p:not(.go), .tiles b, .tiles a > span:last-child)',
    ),
  ].map((box) => {
    const el = box.children.length === 1 && box.firstElementChild.matches('a') ? box.firstElementChild : box
    return { box, el, words: el.textContent.trim().split(/\s+/), html: el.innerHTML }
  })

  /** Words on each line, as the browser has set them. */
  function lines(el) {
    const found = []
    const range = document.createRange()
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let node = walk.nextNode(); node; node = walk.nextNode())
      for (const m of node.data.matchAll(/\S+/g)) {
        range.setStart(node, m.index)
        range.setEnd(node, m.index + m[0].length)
        const rect = range.getClientRects()[0]
        if (!rect) continue
        const last = found[found.length - 1]
        if (last && Math.abs(last.top - rect.top) < rect.height / 2) last.count++
        else found.push({ top: rect.top, count: 1 })
      }
    return found.map((l) => l.count)
  }

  /** The evenest way to break the words into lines of at least LEAST words, or null. */
  function breakUp(words, width, measure) {
    const n = words.length
    const best = Array(n + 1).fill(null)
    best[n] = { cost: 0, next: n }
    for (let i = n - 1; i >= 0; i--)
      for (let j = i + 1; j <= n; j++) {
        const long = measure(words.slice(i, j).join(' '))
        if (long > width) break
        if (!best[j] || (j - i < LEAST && n >= LEAST) || (n < LEAST && j - i < n)) continue
        const loose = j === n ? Math.max(0, 0.4 - long / width) : 1 - long / width
        const cost = best[j].cost + loose * loose + 0.02
        if (!best[i] || cost < best[i].cost) best[i] = { cost, next: j }
      }
    if (!best[0]) return null
    const out = []
    for (let i = 0; i < n; i = best[i].next) out.push(words.slice(i, best[i].next).join(' '))
    return out
  }

  function set() {
    for (const t of texts) {
      t.el.innerHTML = t.html
      t.box.style.fontSize = ''
    }
    const short = texts.filter((t) => {
      const l = lines(t.el)
      return l.length > 1 && l.some((count) => count < LEAST)
    })
    for (const { box, el, words } of short) {
      const style = getComputedStyle(box)
      const size = parseFloat(style.fontSize)
      const width = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      for (let scale = 1; scale > 0.5; scale -= 0.04) {
        pen.font = `${style.fontWeight} ${size * scale}px ${style.fontFamily}`
        const rows = breakUp(words, width * 0.99, (s) => pen.measureText(s).width)
        if (!rows) continue
        if (scale < 1) box.style.setProperty('font-size', `${size * scale}px`, 'important')
        el.replaceChildren(...rows.flatMap((r, i) => (i ? [' ', document.createElement('br'), r] : [r])))
        break
      }
    }
  }
  let width = 0
  const run = () => {
    if (innerWidth === width) return
    width = innerWidth
    set()
  }
  document.fonts.ready.then(run)
  addEventListener('resize', run)
})()
