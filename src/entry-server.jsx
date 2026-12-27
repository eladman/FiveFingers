/**
 * Server entry — used only at build time.
 *
 * `vite build --ssr src/entry-server.jsx` bundles this for Node, and
 * scripts/prerender.mjs imports the result to render every public page to
 * HTML. Crawlers that don't run JavaScript (GPTBot, ClaudeBot, PerplexityBot)
 * then read the page's real text instead of an empty <div id="root">.
 *
 * Nothing here ships to the browser. The client entries (src/main.jsx and the
 * three landing pages' main.jsx) are unchanged in how they mount.
 */

import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.jsx'
import HazanekApp from './hazanek/HazanekApp.jsx'
import HazanekTeamApp from './hazanek-team/HazanekTeamApp.jsx'
import ReefApp from './reef/ReefApp.jsx'
import CoachesCourseApp from './coaches/CoachesCourseApp.jsx'
import { setServerPath } from './lib/router.js'

/** One page of the main site, e.g. renderMain('/academy'). */
export function renderMain(path) {
  setServerPath(path)
  return renderToStaticMarkup(<App />)
}

export const renderHazanek = () => renderToStaticMarkup(<HazanekApp />)
export const renderHazanekTeam = () => renderToStaticMarkup(<HazanekTeamApp />)
export const renderReef = () => renderToStaticMarkup(<ReefApp />)
export const renderCoaches = () => renderToStaticMarkup(<CoachesCourseApp />)

// Data the prerender script needs. Re-exported so the script reads it through
// this bundle rather than importing source files Node can't resolve by itself.
export { META, SITE_URL, personMeta } from './lib/seo.js'
export { ROSTER, FALLEN } from './data/fallen.js'
export { structuredDataFor, llmsTxt } from './lib/structuredData.js'
