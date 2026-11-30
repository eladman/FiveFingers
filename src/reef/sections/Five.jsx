import { useRef } from 'react'
import { ArrowUpLeft } from 'lucide-react'
import { emek, five } from '../content'
import { OutlineLink, Para, PathRule, Title, WRAP, useSectionMotion } from '../shared'

/**
 * The movement behind the way: Five Fingers in brief (with a door to the main
 * site), then its Jezreel Valley branch — the group Guy opened in 2020, grown
 * into the region the centre now stands in. The branch sits on the field green,
 * numbers set large, and ends on the circle closing: alumni coaching here.
 */
export default function Five() {
  const ref = useRef(null)
  useSectionMotion(ref)

  return (
    <section ref={ref} id="five" dir="rtl" aria-labelledby="five-title" className="relative w-full overflow-hidden bg-white scroll-mt-16">
      {/* ── the movement ── */}
      <div className={`${WRAP} py-24 md:py-36`}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-24">
          <div>
            <div className="rv flex items-center gap-3">
              <img src="/logo.png" alt="" className="h-10 w-10 object-contain" />
              <p className="font-heebo font-semibold text-orange-ink text-[0.95rem]">{five.kicker}</p>
            </div>
            <Title id="five-title" title={five.title} accent className="mt-6" />
            <dl className="rv mt-10 md:mt-14 flex gap-10 md:gap-14">
              {five.facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-heebo font-extrabold text-orange leading-none tracking-tight" style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)' }}>
                    <bdi dir="ltr">{f.value}</bdi>
                  </dd>
                  <dd aria-hidden="true" className="mt-2 font-heebo text-navy/65 text-sm md:text-base">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-5 max-w-xl lg:pt-14">
            <Para lead>{five.lead}</Para>
            {five.paragraphs.map((p, i) => (
              <Para key={i}>{p}</Para>
            ))}
            <div className="rv pt-4">
              <OutlineLink href={five.href} external icon={ArrowUpLeft}>
                {five.cta}
              </OutlineLink>
            </div>
          </div>
        </div>
      </div>

      {/* ── the valley branch ── */}
      <div className={`${WRAP} pb-24 md:pb-36`}>
        <article aria-labelledby="emek-title" className="relative overflow-hidden rounded-[1.75rem] bg-valley text-white">
          {/* the valley at sunset — the group on the hill, the coach facing them.
              The photo melts into the field green, and the title sits where it fades. */}
          <div className="relative aspect-[3/4] sm:aspect-[4/3] lg:aspect-[16/8]">
            <img
              src={emek.image}
              alt={emek.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_62%] lg:object-[50%_52%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 -bottom-px"
              style={{ background: 'linear-gradient(to bottom, rgba(47,93,70,0) 30%, rgba(47,93,70,0.55) 62%, rgba(47,93,70,0.92) 86%, #2f5d46 100%)' }}
            />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-2 sm:px-10 md:px-14 lg:px-16">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="rv font-heebo font-semibold text-white text-[0.95rem] [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">{emek.kicker}</p>
                  <Title id="emek-title" as="h3" title={emek.title} size="md" tone="white" accent className="mt-3 [text-shadow:0_2px_24px_rgba(0,0,0,0.3)]" />
                </div>
                <DatePill className="hidden md:inline-flex" />
              </div>
            </div>
          </div>

          <div className="relative px-6 pb-12 pt-10 sm:px-10 md:px-14 md:pb-16 lg:px-16 lg:pb-20">
            <div
              aria-hidden="true"
              className="rf-furrows pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 10rem)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 10rem)' }}
            />
            <DatePill className="relative mb-10 inline-flex md:hidden" />
            <div className="relative mt-2 md:mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-20">
              <div className="space-y-5 max-w-xl">
                {emek.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={`rv font-heebo leading-relaxed ${i === 0 ? 'text-white font-medium' : 'text-white/80'}`}
                    style={{ fontSize: i === 0 ? 'clamp(1.15rem, 1.5vw, 1.35rem)' : 'clamp(1.02rem, 1.15vw, 1.15rem)' }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-10 self-start">
                {emek.stats.map((s) => (
                  <div key={s.label} className="rv border-t border-white/20 pt-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="font-heebo font-extrabold text-orange leading-none tracking-tight" style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4rem)' }}>
                      <bdi dir="ltr">{s.value}</bdi>
                    </dd>
                    <dd aria-hidden="true" className="mt-3 font-heebo text-white/80 text-[0.95rem] md:text-base leading-snug">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mt-14 md:mt-20 border-t border-white/15 pt-10 md:pt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-20">
              <div className="rv">
                <h4 className="font-heebo font-bold text-white text-base md:text-lg">{emek.collabsTitle}</h4>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {emek.collabs.map((c) => (
                    <li key={c} className="rounded-full bg-white/10 px-4 py-2 font-heebo text-[0.95rem] text-white/90 ring-1 ring-white/15">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rv">
                <PathRule width={72} />
                <p className="mt-4 font-ragmarom text-white leading-[1.15] text-balance" style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)' }}>
                  {emek.circle}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

/** The branch's opening date — over the photo on wide screens, under it on phones. */
function DatePill({ className = '' }) {
  return (
    <p className={`rv items-center gap-2.5 self-start whitespace-nowrap rounded-full bg-valley/60 px-4 py-2.5 font-heebo text-[0.8125rem] text-white/90 sm:gap-3 sm:px-5 sm:text-sm ring-1 ring-white/20 backdrop-blur-sm md:self-auto ${className}`}>
      <span className="font-bold text-white" dir="ltr">{emek.date}</span>
      <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />
      {emek.dateLabel}
    </p>
  )
}
