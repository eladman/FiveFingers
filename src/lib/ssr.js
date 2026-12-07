/**
 * Helpers for the build-time HTML (src/entry-server.jsx → scripts/prerender.mjs).
 *
 * `import.meta.env.SSR` is a compile-time constant: true in the server bundle,
 * false in the browser bundle, where every branch on it is dropped.
 */

export const SSR = import.meta.env.SSR

/**
 * A word gap for the prerendered HTML.
 *
 * Animated headings space their words with CSS margins rather than space
 * characters, so the raw HTML would read as one run-together word to anything
 * that doesn't lay the page out — which is every crawler this is for. Renders a
 * real space on the server and nothing at all in the browser.
 */
export const GAP = SSR ? ' ' : null
