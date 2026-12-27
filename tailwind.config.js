/** @type {import('tailwindcss').Config} */
export default {
  // src/coaches has its own palette + config (tailwind.coaches.config.js).
  content: ['./index.html', './dashboard.html', './feedback.html', './lectures.html', './hazanek.html', './hazanek-team.html', './reef.html', './src/**/*.{js,jsx,ts,tsx}', '!./src/coaches/**'],
  theme: {
    extend: {
      colors: {
        orange: '#ff8714',
        'orange-ink': '#ad5100', // text-only orange, AA on all light surfaces — see --orange-ink in index.css
        navy: '#0d1b4b',         // brand dark — text on light + primary dark surfaces
        'navy-deep': '#081028',  // deepest — gradient anchors, vignettes, footer
        'navy-light': '#1e3578', // lifted — gradient tops, elevated dark panels
        surface: '#fafaf8',      // warm off-white section background
        'surface-2': '#f7f5f2',
        line: 'rgba(13,27,75,0.08)', // standard hairline / border
        // Jezreel Valley tones — used by /reef (דרך ריף) alongside navy, with orange as accent only.
        valley: '#2f5d46',        // field green — text-safe on every light surface (7.5:1 on white)
        'valley-soft': '#e9f0e8', // pale green wash
        earth: '#8f5f33',         // soil / ochre — text-safe (5.4:1 on white)
        'earth-soft': '#dcc39c',  // dry-field ochre fill
        wheat: '#f6f1e6',         // warm section background
      },
      fontFamily: {
        sans: ['Heebo', 'Inter', 'sans-serif'],
        serif: ['"Frank Ruhl Libre"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        focus: '0 0 0 3px rgba(255,135,20,0.35)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.25,0.46,0.45,0.94)',
      },
    },
  },
  plugins: [],
}
