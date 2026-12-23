// The homepage opens in the visitor's own language. A language picked by hand is kept on
// the device (not in a cookie) and always wins. Every address stays reachable: only a visit
// to "/" can move, and search engines, which ask for no Spanish, read each page as it is.
;(function () {
  // Readers of these languages in Spain are better served by Spanish than by English
  const SPANISH = ['es', 'ca', 'gl', 'eu', 'ast']
  const KEY = 'language'
  let chosen = null
  try {
    chosen = localStorage.getItem(KEY)
  } catch {
    // Storage is blocked: fall back to the browser's language
  }
  if (location.pathname === '/') {
    const wanted = chosen ? [chosen] : navigator.languages || [navigator.language || 'en']
    const first = wanted
      .map((l) => l.toLowerCase().split('-')[0])
      .find((l) => l === 'en' || SPANISH.includes(l))
    if (first && first !== 'en') location.replace('/es' + location.search + location.hash)
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-lang]')
    if (!link) return
    try {
      localStorage.setItem(KEY, link.dataset.lang)
    } catch {
      // Nothing to remember it with: the link still works
    }
  })
})()
