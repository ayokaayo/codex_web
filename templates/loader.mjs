// The first thing on the homepage: the Hermit's lantern, alone in the dark. Its light grows as the
// pictures arrive, then it goes to his hand and the page opens around it (see js/page.js).
// It is written into the page itself so that it needs no other file, and it only shows when
// JavaScript runs. The words of the page are underneath from the start, for search engines.

// Drawn over the lantern in hermit_night_still.webp, three units to one of its pixels
export const LANTERN = [-12, 198, 264, 508]

const turn = (n, i) => ((i / n) * 360).toFixed(2)
const hatch = (x0, x1, y0, y1, n, slope) =>
  Array.from({ length: n }, (_, i) => {
    const y = y0 + ((y1 - y0) * i) / (n - 1)
    return `M${x0} ${y.toFixed(0)}L${x1} ${(y + slope).toFixed(0)}`
  }).join('')

const lantern = `<svg class="lamp" viewBox="${LANTERN.join(' ')}" aria-hidden="true">
<defs><linearGradient id="lamp-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a63c"/><stop offset=".72" stop-color="#ffe9a0"/><stop offset="1" stop-color="#ffc65e"/></linearGradient></defs>
<g stroke="#0e0c0c" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">
<path d="M99 208C122 208 138 226 137 250 136 276 122 290 99 290S62 276 61 250C60 226 76 208 99 208Z" fill="#d9b332"/><circle cx="99" cy="250" r="14" fill="#050813"/>
<path d="M82 288H124L142 320H80Z" fill="#d9b332"/>
<path d="M80 314L8 358 0 390 66 398 92 316Z" fill="#e8c533"/><path d="M138 314L214 354 232 380 166 398 128 316Z" fill="#e8c533"/><path d="M90 316H136L160 402H70Z" fill="#f3e6df"/>
<path d="M18 398L70 402 78 684 14 662Z" fill="#e8c533"/><path d="M166 402L230 382 240 638 184 692Z" fill="#e8c533"/>
<path d="${hatch(24, 66, 428, 640, 8, 5)}${hatch(176, 230, 440, 660, 9, -30)}" fill="none" stroke-width="8"/>
<path d="M74 406H160L178 692H82Z" fill="#141a33"/><path class="lit" d="M74 406H160L178 692H82Z" fill="url(#lamp-lit)"/></g></svg>`

export const loaderHead = `<style>.loader{display:none}
.wait .loader{--x:50vw;--y:50svh;display:block;position:fixed;inset:0;z-index:50;background:#050813;animation:loader-gives-up 0s 15s forwards}
.wait .loader.opens{-webkit-mask-image:radial-gradient(circle at var(--x) var(--y),transparent var(--r),#000 calc(var(--r) + 24vmax));mask-image:radial-gradient(circle at var(--x) var(--y),transparent var(--r),#000 calc(var(--r) + 24vmax))}
@keyframes loader-gives-up{to{visibility:hidden}}
.loader-in{animation:loader-in .7s .45s both}@keyframes loader-in{from{opacity:0}}
.loader-in>*{position:absolute;left:0;top:0;transform-origin:0 0}
.loader .lamp{height:clamp(112px,17svh,160px);width:auto;overflow:visible;aspect-ratio:${LANTERN[2]}/${LANTERN[3]};transform:translate(50vw,50svh) translate(-50%,-56%)}
.loader .lit{opacity:0}
.loader .halo{width:120vmin;height:120vmin;margin:-60vmin 0 0 -60vmin;border-radius:50%;background:radial-gradient(closest-side,rgba(255,206,118,.5),rgba(255,170,80,.2) 28%,rgba(255,150,70,.06) 60%,transparent);transform-origin:50% 50%;transform:translate(50vw,50svh) scale(.2);opacity:0}
.loader .hours{width:clamp(270px,44svh,400px);aspect-ratio:1;fill:none;stroke:#ffd98a;stroke-width:2.4;stroke-linecap:round;transform:translate(50vw,50svh) translate(-50%,-50%)}
.loader .hours path{opacity:.16;transition:opacity .6s}.loader .hours .on{opacity:.95}</style>
<script>document.documentElement.classList.add('wait')</script>`

/** 22 rays, one for each major card, light up around the lantern as the page arrives. */
export const loader = (label) => `<div class="loader" id="loader" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100"><div class="loader-in">
<i class="halo"></i>
<svg class="hours" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<path d="M0 ${i % 2 ? -90 : -86}C1.2 -92 -1 -94 0 -98" transform="rotate(${turn(22, i)})"/>`).join('')}</svg>
${lantern}
</div></div>`
