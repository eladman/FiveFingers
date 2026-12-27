/**
 * Structured data (schema.org JSON-LD) and llms.txt.
 *
 * Search engines and AI assistants read these to learn, without guessing from
 * layout, what the movement is, where it is, what it runs and what it answers
 * to common questions. scripts/prerender.mjs writes them into each page at
 * build time.
 *
 * Everything here is derived from the data modules the pages themselves render,
 * so the markup can't drift from the visible copy. Two rules follow from that:
 *   - Nothing is stated here that the site doesn't state. There are no prices
 *     on the site, so no prices here — except הזנק, which the page says is free.
 *   - Copy still marked as draft in the data files (the /liabah and /academy
 *     FAQs, the example year plans) is left out until it is confirmed.
 */

import { META, SITE_URL } from './seo.js'
import { WHATSAPP, EMAIL, PHONE_DISPLAY, ADDRESS, ADDRESS_DISPLAY, SOCIAL, AMIR_WHATSAPP } from '../data/contact.js'
import { locations } from '../data/liabahData.js'
import { programs as academyPrograms } from '../data/academyData.js'
import { YOAV_URL, YOAV_INTRO } from '../data/alumniData.js'
import { BIO_PARAGRAPH } from '../data/amirData.js'
import { HERO_META } from '../data/aboutData.js'
import * as hazanek from '../hazanek/content.js'
import * as reef from '../reef/content.js'
import { faqItems as coachesFaq } from '../coaches/faq.js'

/** What the movement is, in the words the site already uses to introduce it. */
const ABOUT = `${reef.five.lead} ${reef.five.paragraphs[0]}`

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
const HQ_ID = `${SITE_URL}/#headquarters`
const AMIR_ID = `${SITE_URL}/amir#person`

const url = (path) => SITE_URL + (path === '/' ? '/' : path)
const ORG_REF = { '@id': ORG_ID }

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: ADDRESS.street,
  addressLocality: ADDRESS.city,
  addressCountry: ADDRESS.country,
}

/** The cities the youth groups run in, as listed on /liabah. */
const areaServed = locations.map((l) => ({ '@type': 'City', name: l.city }))

function organization() {
  return {
    '@type': ['EducationalOrganization', 'NGO'],
    '@id': ORG_ID,
    name: 'חמש אצבעות',
    alternateName: ['תנועת חמש אצבעות', 'Five Fingers', '5 אצבעות'],
    url: url('/'),
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/new_link_logo.jpg`,
    description: ABOUT,
    slogan: 'מצוינות ערכית',
    foundingDate: '2014',
    founder: [
      { '@type': 'Person', '@id': AMIR_ID, name: 'עמיר מנחם', url: url('/amir') },
      { '@type': 'Person', name: 'יורם מנחם' },
    ],
    address: postalAddress,
    telephone: `+${WHATSAPP}`,
    email: EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${WHATSAPP}`,
      email: EMAIL,
      availableLanguage: ['he'],
      areaServed: 'IL',
    },
    areaServed: { '@type': 'Country', name: 'ישראל' },
    sameAs: SOCIAL,
  }
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: url('/'),
    name: 'חמש אצבעות',
    inLanguage: 'he-IL',
    publisher: ORG_REF,
  }
}

/** The headquarters as a place people can find, call and write to. */
function headquarters() {
  return {
    '@type': 'LocalBusiness',
    '@id': HQ_ID,
    name: 'חמש אצבעות',
    description: META.home.description,
    url: url('/'),
    image: `${SITE_URL}/new_link_logo.jpg`,
    logo: `${SITE_URL}/logo.png`,
    address: postalAddress,
    telephone: `+${WHATSAPP}`,
    email: EMAIL,
    areaServed,
    parentOrganization: ORG_REF,
    sameAs: SOCIAL,
  }
}

function webPage({ path, title, description }) {
  return {
    '@type': 'WebPage',
    '@id': `${url(path)}#webpage`,
    url: url(path),
    name: title,
    description,
    inLanguage: 'he-IL',
    isPartOf: { '@id': SITE_ID },
    about: ORG_REF,
  }
}

/** Home → (parent) → this page. Skipped for the homepage itself. */
function breadcrumbs(trail) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'חמש אצבעות', path: '/' }, ...trail].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: url(c.path),
    })),
  }
}

function course({ path, name, description, audience, extra = {} }) {
  return {
    '@type': 'Course',
    '@id': `${url(path)}#course`,
    name,
    description,
    url: url(path),
    inLanguage: 'he',
    provider: ORG_REF,
    ...(audience ? { audience: { '@type': 'EducationalAudience', audienceType: audience } } : {}),
    ...extra,
  }
}

function faqPage(path, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${url(path)}#faq`,
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

/** "קבוצות הנוער · גילאי 10–18 | חמש אצבעות" → ["קבוצות הנוער", "גילאי 10–18"] */
function titleParts(view) {
  return META[view].title.split(' | ')[0].split(' · ')
}

/** Page-specific nodes, on top of the organisation, site and page every page gets. */
const PAGE_NODES = {
  home: () => [headquarters()],

  about: () => [headquarters(), breadcrumbs([{ name: 'אודות', path: '/about' }])],

  liabah: () => [
    course({
      path: '/liabah',
      name: 'קבוצות הנוער (הליבה)',
      description: META.liabah.description,
      audience: titleParts('liabah')[1],
      extra: {
        hasPart: ['young', 'middle', 'high'].map((b) => ({ '@id': `${url(`/liabah/${b}`)}#course` })),
      },
    }),
    breadcrumbs([{ name: 'קבוצות הנוער', path: '/liabah' }]),
  ],

  ...Object.fromEntries(
    ['young', 'middle', 'high'].map((band) => {
      const view = `liabah-${band}`
      const [name, grades] = titleParts(view)
      return [
        view,
        () => [
          course({
            path: `/liabah/${band}`,
            name,
            description: META[view].description,
            audience: grades,
            extra: { isPartOf: { '@id': `${url('/liabah')}#course` } },
          }),
          breadcrumbs([
            { name: 'קבוצות הנוער', path: '/liabah' },
            { name, path: `/liabah/${band}` },
          ]),
        ],
      ]
    }),
  ),

  academy: () => [
    // הזנק has its own page (and its own Course there); the other two tracks live here.
    ...academyPrograms
      .filter((p) => !p.pageHref)
      .map((p) => ({
        ...course({ path: '/academy', name: p.title, description: p.description, audience: p.forWhom }),
        '@id': `${url('/academy')}#course-${p.id}`,
      })),
    breadcrumbs([{ name: 'המכינה הקדם צבאית', path: '/academy' }]),
  ],

  alumni: () => [
    course({
      path: '/alumni',
      name: 'תוכנית יואב',
      description: YOAV_INTRO,
      audience: 'צעירות וצעירים בגילאי 22–29',
      extra: { sameAs: YOAV_URL },
    }),
    breadcrumbs([{ name: 'הבוגרים', path: '/alumni' }]),
  ],

  amir: () => [
    {
      '@type': 'Person',
      '@id': AMIR_ID,
      name: 'עמיר מנחם',
      jobTitle: 'מייסד ויו״ר תנועת חמש אצבעות',
      description: BIO_PARAGRAPH,
      url: url('/amir'),
      telephone: `+${AMIR_WHATSAPP}`,
      worksFor: ORG_REF,
    },
    breadcrumbs([{ name: 'עמיר מנחם', path: '/amir' }]),
  ],

  collabs: () => [breadcrumbs([{ name: 'שיתופי פעולה', path: '/collabs' }])],
  team: () => [breadcrumbs([{ name: 'הצוות', path: '/team' }])],
  memorial: () => [breadcrumbs([{ name: 'היכל הזיכרון', path: '/memorial' }])],

  hazanek: () => [
    course({
      path: '/hazanek',
      name: hazanek.hero.title,
      description: hazanek.about.paragraphs[0],
      audience: 'מסיימות ומסיימי י״ב',
      extra: {
        timeRequired: 'P6W',
        isAccessibleForFree: true,
        // The page states it outright: "ההשתתפות ללא עלות".
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'ILS', category: 'Free', url: url('/hazanek') },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Onsite',
          courseWorkload: 'P6W',
          location: { '@type': 'Place', name: 'בית הדור הבא, חוות אהרונסון, עתלית' },
        },
      },
    }),
    faqPage('/hazanek', hazanek.faq.items),
    breadcrumbs([
      { name: 'המכינה הקדם צבאית', path: '/academy' },
      { name: hazanek.hero.title, path: '/hazanek' },
    ]),
  ],

  'hazanek-team': () => [
    breadcrumbs([
      { name: hazanek.hero.title, path: '/hazanek' },
      { name: 'גיוס מדריכים ומדריכות להזנק', path: '/hazanek-team' },
    ]),
  ],

  coaches: ({ description }) => [
    course({
      path: '/coaches-course',
      name: 'קורס מאמנים',
      description,
      extra: {
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Onsite',
          location: { '@type': 'Place', name: ADDRESS_DISPLAY, address: postalAddress },
        },
      },
    }),
    faqPage('/coaches-course', coachesFaq),
    breadcrumbs([{ name: 'קורס מאמנים', path: '/coaches-course' }]),
  ],

  reef: ({ description }) => [
    {
      '@type': 'EducationalOrganization',
      '@id': `${url('/reef')}#center`,
      name: reef.hero.title,
      alternateName: reef.hero.subtitle,
      description,
      url: url('/reef'),
      image: `${SITE_URL}/reef/og-run.jpg`,
      telephone: `+${reef.GUY.whatsapp}`,
      email: reef.GUY.email,
      address: { '@type': 'PostalAddress', addressLocality: 'נהלל', addressRegion: 'עמק יזרעאל', addressCountry: 'IL' },
      parentOrganization: ORG_REF,
      sameAs: [reef.LINKS.instagram],
    },
    breadcrumbs([{ name: reef.hero.title, path: '/reef' }]),
  ],
}

/**
 * The JSON-LD for one page.
 *
 * @param key   a view name from META, or 'hazanek' / 'reef' / 'coaches', or
 *              'person' for one fallen alum's memorial page
 * @param page  { path, title, description } as written into that page's <head>
 */
export function structuredDataFor(key, page) {
  const extra =
    key === 'person'
      ? [breadcrumbs([{ name: 'היכל הזיכרון', path: '/memorial' }, { name: page.name, path: page.path }])]
      : (PAGE_NODES[key]?.(page) ?? [])
  return {
    '@context': 'https://schema.org',
    '@graph': [organization(), website(), webPage(page), ...extra],
  }
}

/* ── llms.txt ────────────────────────────────────────────────────────────── */

const LLMS_PAGES = [
  ['תוכניות', ['liabah', 'liabah-young', 'liabah-middle', 'liabah-high', 'academy', 'alumni', 'collabs']],
  ['על התנועה', ['about', 'amir', 'team', 'memorial']],
]

/** /llms.txt — a short, plain guide to the site for AI assistants. */
export function llmsTxt(standalone) {
  const link = (title, path, description) => `- [${title}](${url(path)}): ${description}`
  const fromMeta = (view) => link(META[view].title.split(' | ')[0], META[view].path, META[view].description)
  const regions = [...new Set(locations.map((l) => l.region))]
    .map((r) => `- אזור ${r}: ${locations.filter((l) => l.region === r).map((l) => l.city).join(', ')}`)

  return `# חמש אצבעות (Five Fingers)

> Five Fingers (חמש אצבעות) is an Israeli educational-social movement, founded in 2014 by Amir Menachem and his father Yoram Menachem. It develops young people from age 10 through physical-mental training, values education, a close-knit group and a coach, with the aim of raising people who act with initiative and responsibility ("the person in the arena"). The site is in Hebrew.

${ABOUT}

- ${HERO_META[2]} ברחבי הארץ
- חמשת הערכים: מצוינות, מסוגלות, גריט, לקיחת אחריות, שייכות ומשמעות
- השיטה: חוויה מאתגרת, קבוצה מלוכדת, ומאמן/ת

## יצירת קשר

- טלפון / וואטסאפ: ${PHONE_DISPLAY} (+${WHATSAPP})
- מייל: ${EMAIL}
- כתובת: ${ADDRESS_DISPLAY}
- אתר: ${url('/')}

${LLMS_PAGES.map(([heading, views]) => `## ${heading}\n\n${views.map(fromMeta).join('\n')}`).join('\n\n')}

## עמודים נוספים

${standalone.map((p) => link(p.title.replace(/ - חמש אצבעות$/, ''), p.path, p.description)).join('\n')}

## איפה פועלות קבוצות הנוער

${regions.join('\n')}

פירוט הקבוצות, ימי האימון והמאמנים בכל יישוב: ${url('/liabah')}

## מחירים

האתר אינו מפרסם מחירים. מכינת הזנק היא ללא עלות (בסבסוד מלא). לפרטי עלות של שאר התוכניות יש ליצור קשר.

## Optional

${['accessibility', 'privacy'].map(fromMeta).join('\n')}
- [מפת האתר](${SITE_URL}/sitemap.xml): כל עמודי האתר
`
}
