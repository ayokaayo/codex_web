# codextarot.com

The website for the Codex Tarot app, in English and Spanish. Plain HTML, CSS and JavaScript, with no framework.

```sh
npm install
npm run dev     # builds to dist/ and serves it on http://localhost:4173
npm run build
npm run lint
```

## Where things are

- `content/en.mjs`, `content/es.mjs`: every word on the site, page titles and descriptions included. The build fails if one language misses a text.
- `content/legal/`: the privacy, terms and delete-account pages.
- `content/cards.mjs`: which cards and which details each sample reading shows.
- `templates/`: the HTML of each page, and the tags that search engines and social networks read.
- `public/js/page.js`: draws and moves the homepage. `public/js/language.js`: opens it in the visitor's language.
- `scripts/build.mjs`: writes one HTML file for each page and language, plus `sitemap.xml`, `robots.txt` and `404.html`.

## Rules to keep

- The sample readings are written in advance. The site never calls the app's server or an AI.
- The app links to `/privacy` and `/terms`, and to their `/es` versions. Don't move them.
- No cookies. The language choice is kept in the browser's local storage, and Vercel Web Analytics counts visits without cookies.
- The card pictures come from the CBD Tarot de Marseille by Yoav Ben-Dov. Keep the credit and the link in the footer.

## Adding a language

Copy `content/en.mjs` and the files in `content/legal/`, then add the language to `templates/shared.mjs`, `templates/home.mjs`, `scripts/build.mjs` and `public/js/language.js`. It also needs a sharing picture, `public/og-<language>.jpg`.
