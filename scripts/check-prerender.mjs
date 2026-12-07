/**
 * Post-build check: is every public page readable without JavaScript?
 *
 * Reads the built files the way a crawler that doesn't run scripts would, and
 * fails the build if a page would reach it empty or garbled. It is the local
 * stand-in for `curl -A "GPTBot" https://5fingers.org.il/<page>`.
 *
 * For every URL in the sitemap it checks that the page has: real text in
 * #root, exactly one <h1>, its own <title> and canonical, a description,
 * structured data that parses, and no signs of animation-only markup leaking
 * through (words glued together, counters frozen at zero).
 *
 * Run automatically at the end of `npm run build`.
 */

import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const SITE_URL = 'https://5fingers.org.il'

/** Text as a plain extractor sees it: inline tags vanish, everything else breaks a line. */
const toText = (html) =>
  html
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<\/?(span|b|i|em|strong|a|u|small|sup|sub|mark)(\s[^>]*)?>/g, '')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&[a-z#0-9]+;/gi, ' ')

const sitemap = await readFile(join(DIST, 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

const problems = []
const titles = new Map()

for (const loc of locs) {
  const path = loc.slice(SITE_URL.length).replace(/\/$/, '') || '/'
  const fail = (msg) => problems.push(`${path}: ${msg}`)

  // "/academy" is dist/academy/index.html; the landing pages are dist/<name>.html (vercel.json rewrites).
  const file = [join(DIST, path, 'index.html'), join(DIST, `${path}.html`)].find(existsSync)
  if (!file) { fail('no HTML file in dist'); continue }
  const html = await readFile(file, 'utf8')

  const start = html.indexOf('<div id="root" data-prerender>')
  if (start < 0) { fail('#root has no prerendered content'); continue }
  const body = html.slice(start, html.lastIndexOf('<script type="module"') > start ? html.lastIndexOf('<script type="module"') : undefined)
  const text = toText(body)

  const chars = text.replace(/\s+/g, ' ').trim().length
  if (chars < 800) fail(`only ${chars} characters of text`)

  const h1 = body.match(/<h1\b[\s\S]*?<\/h1>/g) || []
  if (h1.length !== 1) fail(`${h1.length} <h1> elements (want exactly 1)`)
  else if (!toText(h1[0]).trim()) fail('<h1> has no text')

  const glued = text.split(/\s+/).filter((w) => /^[֐-׿״׳־]{24,}$/.test(w))
  if (glued.length) fail(`words run together: ${glued.slice(0, 3).join(' · ')}`)

  if (/(^|\n)\s*0\+?\s*(\n|$)/.test(text)) fail('a counter is frozen at 0')

  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1].trim()
  if (!title) fail('no <title>')
  else if (titles.has(title)) fail(`same <title> as ${titles.get(title)}`)
  else titles.set(title, path)

  if (!/<meta\s+name="description"\s+content="[^"]{30,}"/.test(html)) fail('missing or very short meta description')

  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1]
  if (canonical !== loc) fail(`canonical is ${canonical}, sitemap says ${loc}`)

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  if (!blocks.length) fail('no JSON-LD')
  for (const [, json] of blocks) {
    try {
      const types = JSON.parse(json)['@graph'].flatMap((n) => n['@type'])
      if (!types.includes('EducationalOrganization')) fail('JSON-LD has no organisation')
    } catch (e) {
      fail(`JSON-LD does not parse: ${e.message}`)
    }
  }
}

for (const f of ['robots.txt', 'llms.txt']) if (!existsSync(join(DIST, f))) problems.push(`${f} is missing`)

if (problems.length) {
  console.error(`\nprerender check failed (${problems.length}):\n  ` + problems.join('\n  ') + '\n')
  process.exit(1)
}
console.log(`prerender check passed · ${locs.length} pages readable without JavaScript`)
