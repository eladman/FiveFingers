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
          <div aria-hidden="true" className="rf-furrows pointer-events-none absolute inset-0 opacity-[0.07]" />
          <div className="relative px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:px-16 lg:py-20">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="rv font-heebo font-semibold text-white/90 text-[0.95rem]">{emek.kicker}</p>
                <Title id="emek-title" as="h3" title={emek.title} size="md" tone="white" accent className="mt-3" />
              </div>
              <p className="rv inline-flex items-center gap-3 self-start rounded-full bg-white/10 px-5 py-2.5 font-heebo text-sm text-white/85 ring-1 ring-white/15 md:self-auto">
                <span className="font-bold text-white" dir="ltr">{emek.date}</span>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />
                {emek.dateLabel}
              </p>
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 lg:gap-20">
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

            <div className="mt-14 md:mt-20 border-t border-white/15 pt-10 md:pt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 lg:gap-20">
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
