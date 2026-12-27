import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { existsSync } from 'fs'

// Lecture-feedback links are /f/<code>; Vercel rewrites them to feedback.html
// (vercel.json), and /lectures, /coaches-course, /hazanek, /reef + /newslaterprep to their standalone pages. Mirror that in dev + preview so the QR flow works locally.
// /newsletter/<slug> is a Vercel Function (api/newsletter.js); run the same handler here.
const feedbackRewrite = {
  name: 'feedback-rewrite',
  configureServer(server) {
    server.middlewares.use(newsletter)
    server.middlewares.use(rewrite)
  },
  configurePreviewServer(server) {
    server.middlewares.use(newsletter)
    server.middlewares.use(rewrite)
    server.middlewares.use(routeFiles)
  },
}
async function newsletter(req, res, next) {
  const m = req.url.match(/^\/newsletter\/([^/?]+)(\/cover\.jpg)?\/?(\?.*)?$/)
  if (!m) return next()
  Object.assign(process.env, loadEnv('development', process.cwd(), 'VITE_'))
  const { default: handler } = await import('./api/newsletter.js')
  req.url = `/api/newsletter?slug=${m[1]}${m[2] ? '&cover=1' : ''}`
  handler(req, res).catch(next)
}
// Each route is a real file, dist/<route>/index.html (scripts/prerender.mjs), and
// Vercel serves /academy from it. `vite preview` only does so for /academy/ and
// otherwise answers with the homepage's file, so point it at the right one.
// Without this, a local `curl localhost:4173/academy` shows the wrong page.
function routeFiles(req, _res, next) {
  const [path, query] = req.url.split('?')
  if (!path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path) && existsSync(resolve(__dirname, 'dist' + path, 'index.html'))) {
    req.url = `${path}/index.html${query ? `?${query}` : ''}`
  }
  next()
}
function rewrite(req, _res, next) {
  if (/^\/f\/[a-z0-9]+\/?(\?.*)?$/i.test(req.url)) req.url = '/feedback.html'
  else if (/^\/lectures\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/lectures\/?/, '/lectures.html')
  else if (/^\/coaches-course\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/coaches-course\/?/, '/coaches-course.html')
  else if (/^\/hazanek\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/hazanek\/?/, '/hazanek.html')
  else if (/^\/hazanek-team\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/hazanek-team\/?/, '/hazanek-team.html')
  else if (/^\/reef\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/reef\/?/, '/reef.html')
  else if (/^\/newslaterprep\/?(\?.*)?$/.test(req.url)) req.url = req.url.replace(/^\/newslaterprep\/?/, '/newsletter-prep.html')
  next()
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), feedbackRewrite],
  // The second build pass (`vite build --ssr src/entry-server.jsx`) bundles the
  // page components for Node so scripts/prerender.mjs can render each page's
  // HTML at build time. gsap ships ES modules from a package that isn't marked
  // as one, which Node can't always import, so it is bundled in rather than
  // left as an external.
  ssr: { noExternal: ['gsap'] },
  build: {
    // public/ is already copied by the client build; the server bundle is only
    // ever imported by the prerender script and needs none of it.
    copyPublicDir: !isSsrBuild,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        feedback: resolve(__dirname, 'feedback.html'),
        lectures: resolve(__dirname, 'lectures.html'),
        coaches: resolve(__dirname, 'coaches-course.html'),
        hazanek: resolve(__dirname, 'hazanek.html'),
        hazanekTeam: resolve(__dirname, 'hazanek-team.html'),
        reef: resolve(__dirname, 'reef.html'),
        newsletterPrep: resolve(__dirname, 'newsletter-prep.html'),
      },
      output: {
        // Shared chunks are named after a module inside them by default, which
        // produced e.g. assets/analytics-*.js. Content blockers block names like
        // that, and since the entries import these chunks statically, one
        // blocked chunk blanked the whole page. Hash-only names can't match.
        chunkFileNames: 'assets/c-[hash].js',
      },
    },
  },
}))
