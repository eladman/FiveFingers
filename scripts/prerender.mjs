/**
 * Post-build prerender.
 *
 * Vite emits HTML files whose <body> is an empty <div id="root">: fine for a
 * browser, which runs the app and fills it in, but crawlers that don't run
 * JavaScript (GPTBot, ClaudeBot, PerplexityBot, link previewers) would see a
 * page with a title and nothing else.
 *
 * So for every public page this writes a real HTML file at its real path with:
 *   1. The page's own <title>, description, canonical and share tags.
 *   2. The page's full content, rendered from the same React components by
 *      dist-ssr/entry-server.js (built from src/entry-server.jsx).
 *   3. Structured data (JSON-LD) describing the organisation and the page.
 * Plus sitemap.xml and llms.txt.
 *
 * Real files also mean no catch-all rewrite, so unknown URLs still 404 properly
 * instead of silently returning the app shell (a soft 404).
 *
 * Visitors don't see the prerendered copy. A small snippet in <head> hides it
 * for browsers that run JavaScript, and each client entry empties #root before
 * mounting the app, so the site loads and animates exactly as it did before.
 * If the app's script fails to load, the snippet shows the copy instead of a
 * blank page.
 *
 * Run automatically by `npm run build`, after both Vite builds.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')

const app = await import(pathToFileURL(join(ROOT, 'dist-ssr/entry-server.js')).href)
const { META, SITE_URL, ROSTER, FALLEN, personMeta, structuredDataFor, llmsTxt } = app

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&')

const EMPTY_ROOT = '<div id="root"></div>'

/**
 * Hides the prerendered copy from browsers that will run the app, and brings
 * it back if the app's script can't load (a content blocker, a failed request).
 */
const HEAD_SNIPPET = `<script>(function(d){var h=d.documentElement;h.classList.add('js');addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'&&t.type==='module')h.classList.remove('js')},true)})(document)</script>
    <style>.js #root[data-prerender]{display:none}</style>`

/**
 * Make the rendered markup cheap to carry and easy to read as text.
 *
 * It sits in the page hidden, so it must not start downloads behind the app's
 * back: React's image preload hints are dropped, images and iframes are made
 * lazy, videos are told not to buffer. And adjacent elements get a space
 * between them, so text extraction never glues two links or two labels into
 * one word (layout separates them on screen; raw HTML has nothing between).
 */
function tidy(markup) {
  return markup
    .replace(/<link\b[^>]*\brel="preload"[^>]*>/g, '')
    .replace(/<(img|iframe)\b(?![^>]*\bloading=)/g, '<$1 loading="lazy"')
    .replace(/<video\b([^>]*)>/g, (_, attrs) =>
      `<video${attrs.replace(/\s(autoplay|preload)(="[^"]*")?/gi, '')} preload="none">`)
    .replace(/(<\/[a-z][a-z0-9]*>)(?=<[a-z])/gi, '$1 ')
}

/** Roughly what a text-only crawler takes from the markup. */
const visibleText = (markup) =>
  markup.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Put a page's content, the head snippet and its structured data into an HTML file. */
function fill(html, path, markup, jsonLd) {
  if (!html.includes(EMPTY_ROOT)) {
    throw new Error(`${path}: no empty #root to fill. Run the full \`npm run build\`, not this script on its own.`)
  }
  const body = tidy(markup)
  const words = visibleText(body).length
  if (words < 400) throw new Error(`${path}: rendered only ${words} characters of text — the page came out empty.`)

  const ld = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
  // Function replacers: page copy may contain "$", which a string replacement would interpret.
  return html
    .replace(EMPTY_ROOT, () => `<div id="root" data-prerender>${body}</div>`)
    .replace('</head>', () => `  ${HEAD_SNIPPET}\n    ${ld}\n  </head>`)
}

/** Swap the metadata in a copy of index.html. */
function withHead(shell, { title, description, canonical, noindex = false }) {
  let html = shell

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)

  const setMeta = (attr, key, value) => {
    const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`)
    html = html.replace(re, (_, open, close) => open + esc(value) + close)
  }
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)

  // canonical + og:url are not in the source shell — inject them.
  const extra = [
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '',
  ].filter(Boolean).join('\n    ')

  return html.replace('</head>', () => `  ${extra}\n  </head>`)
}

async function emit(path, html) {
  // "/" is dist/index.html; "/academy" is dist/academy/index.html.
  const outPath = path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html')
  await mkdir(dirname(outPath), { recursive: true })
  await writeFile(outPath, html, 'utf8')
  return outPath
}

const shell = await readFile(join(DIST, 'index.html'), 'utf8')

const urls = []
let count = 0

/** One page of the main app: head, body and structured data. */
async function emitAppPage(key, meta, priority) {
  const canonical = SITE_URL + (meta.path === '/' ? '/' : meta.path)
  const html = fill(
    withHead(shell, { ...meta, canonical }),
    meta.path,
    app.renderMain(meta.path),
    structuredDataFor(key, meta),
  )
  await emit(meta.path, html)
  urls.push({ loc: canonical, priority })
  count++
}

// ── Fixed routes ────────────────────────────────────────────────────────────
for (const [view, meta] of Object.entries(META)) {
  await emitAppPage(view, meta, meta.path === '/' ? '1.0' : '0.8')
}

// ── One page per fallen alum ────────────────────────────────────────────────
for (const entry of ROSTER) {
  const feminine = !!(entry.id && FALLEN[entry.id] && FALLEN[entry.id].feminine)
  await emitAppPage('person', { ...personMeta(entry.n, entry.id, feminine), name: `${entry.n} ז״ל` }, '0.7')
}

// ── Standalone landing pages ────────────────────────────────────────────────
// Each is its own Vite entry (hazanek.html, reef.html, coaches-course.html)
// with its metadata already in the file, served at its clean URL by a
// vercel.json rewrite. They get their content and structured data in place.
const STANDALONE = [
  { key: 'hazanek', path: '/hazanek', file: 'hazanek.html', render: app.renderHazanek },
  { key: 'hazanek-team', path: '/hazanek-team', file: 'hazanek-team.html', render: app.renderHazanekTeam },
  { key: 'reef', path: '/reef', file: 'reef.html', render: app.renderReef },
  { key: 'coaches', path: '/coaches-course', file: 'coaches-course.html', render: app.renderCoaches },
]
const standalonePages = []
for (const { key, path, file, render } of STANDALONE) {
  const filePath = join(DIST, file)
  const html = await readFile(filePath, 'utf8')
  const page = {
    path,
    title: unesc(html.match(/<title>([\s\S]*?)<\/title>/)[1].trim()),
    description: unesc(html.match(/<meta\s+name="description"\s+content="([^"]*)"/)[1]),
  }
  await writeFile(filePath, fill(html, path, render(), structuredDataFor(key, page)), 'utf8')
  standalonePages.push(page)
  urls.push({ loc: SITE_URL + path, priority: '0.8' })
  count++
}

// ── Design preview — kept working, kept out of the index, left client-only ──
await emit('/hero-concepts', withHead(shell, {
  title: 'Hero concepts · חמש אצבעות',
  description: 'תצוגת עיצוב פנימית.',
  canonical: SITE_URL + '/hero-concepts',
  noindex: true,
}))

// ── Sitemap ─────────────────────────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by scripts/prerender.mjs — do not edit by hand. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, priority }) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')}
</urlset>
`
await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8')

// ── llms.txt — a plain-text guide to the site for AI assistants ─────────────
await writeFile(join(DIST, 'llms.txt'), llmsTxt(standalonePages), 'utf8')

console.log(`prerendered ${count} pages with content · sitemap lists ${urls.length} URLs · llms.txt written`)
