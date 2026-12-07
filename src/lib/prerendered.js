/**
 * The mount point for the app, emptied first.
 *
 * In production #root arrives already holding a prerendered copy of the page:
 * the build writes it there for crawlers that don't run JavaScript (see
 * scripts/prerender.mjs), and CSS keeps it hidden from everyone else. The app
 * doesn't adopt that markup. It clears it and renders fresh, so entrances and
 * scroll animations start from the same blank slate they always have.
 */
export function emptyRoot() {
  const root = document.getElementById('root')
  root.replaceChildren()
  root.removeAttribute('data-prerender')
  return root
}
