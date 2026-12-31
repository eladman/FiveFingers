import { APP_EMAIL } from '../data/appPrivacy'
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP } from '../data/contact'

const PHONE_INTL = `+972-${WHATSAPP.slice(3, 5)}-${WHATSAPP.slice(5, 8)}-${WHATSAPP.slice(8)}`

function Block({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (block.lead) {
    return <p><strong className="text-navy">{block.lead}</strong> {block.text}</p>
  }
  return (
    <ul className="list-disc ps-5 space-y-2 marker:text-orange">
      {block.list.map((item) =>
        typeof item === 'string'
          ? <li key={item}>{item}</li>
          : <li key={item[0]}><strong className="text-navy">{item[0]}:</strong> {item[1]}</li>
      )}
    </ul>
  )
}

/** One language of the app's privacy policy (src/data/appPrivacy.js), on /privacy. */
export default function AppPrivacy({ policy, linkClass }) {
  const { id, lang, dir, title, updated, sections } = policy
  return (
    <section
      id={id}
      lang={lang}
      dir={dir}
      aria-labelledby={`${id}-title`}
      // Padding, not scroll-margin: Lenis ignores the margin and the title would land under the navbar.
      className="pt-32 text-start"
    >
      <h2 id={`${id}-title`} className="font-heebo font-extrabold text-navy text-3xl md:text-4xl leading-tight">{title}</h2>
      <p className="mt-3 text-navy/65 text-sm">{updated}</p>

      {sections.map((s) => (
        <div key={s.title} className="mt-10">
          <h3 className="font-heebo font-bold text-navy text-xl md:text-2xl mb-4">{s.title}</h3>
          <div className="text-navy/80 leading-relaxed space-y-3">
            {s.body.map((b, i) => <Block key={i} block={b} />)}
            {s.contact && (
              <p>
                {s.contact.before}
                <a href={`mailto:${APP_EMAIL}`} className={linkClass} dir="ltr">{APP_EMAIL}</a>
                {s.contact.or}
                <a href={PHONE_HREF} className={linkClass} dir="ltr">{lang === 'he' ? PHONE_DISPLAY : PHONE_INTL}</a>
              </p>
            )}
          </div>
        </div>
      ))}
    </section>
  )
}
