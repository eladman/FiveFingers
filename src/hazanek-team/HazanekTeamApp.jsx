import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import ConsentBanner from '../components/ConsentBanner'
import useReveal from '../hooks/useReveal'
import Footer from '../hazanek/sections/Footer'
import { goToRegister, Ltr } from '../hazanek/shared'
import Register from './Register'
import { hero, why, who, role, partners } from './content'

const WRAP = 'max-w-screen-xl mx-auto px-5 sm:px-8 md:px-12'

/** /hazanek-team - standalone page recruiting instructors for מכינת הזנק. */
export default function HazanekTeamApp() {
  return (
    <>
      <a href="#main" className="skip-link">דילוג לתוכן</a>
      <main id="main">
        <Hero />
        <Why />
        <Who />
        <Role />
        <Register />
        <Partners />
      </main>
      <Footer />
      <StickyCta />
      <ConsentBanner />
    </>
  )
}

function Hero() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-el', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: 'power3.out', delay: 0.15 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="top" dir="rtl" className="relative w-full h-[100svh] min-h-[640px] overflow-hidden bg-navy-deep text-white">
      {/* The instructor and the front row sit in the upper half; the empty sand below carries the text. */}
      <picture>
        <source media="(max-width: 767px)" srcSet={hero.imageMobile} />
        <img
          src={hero.image}
          alt={hero.imageAlt}
          fetchPriority="high"
          className="absolute inset-x-0 top-0 w-full h-[72%] md:-top-[16%] md:h-[116%] object-cover object-[36%_50%] md:object-[30%_80%]"
        />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 bg-orange/10 mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/50 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[78%] md:h-[72%] bg-gradient-to-t from-navy-deep from-[38%] md:from-[8%] via-navy-deep/75 to-transparent" />

      <header className="absolute top-0 inset-x-0 z-20">
        <div className={`${WRAP} pt-5 md:pt-7`}>
          <a href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="חמש אצבעות - לאתר התנועה">
            <img src="/logo.png" alt="" className="h-9 md:h-11 w-auto" />
            <span className="font-heebo font-extrabold text-white text-base md:text-lg leading-none">חמש אצבעות</span>
          </a>
        </div>
      </header>

      <div className={`relative z-10 h-full ${WRAP} flex flex-col justify-end pb-10 md:pb-14`}>
        <h1
          className="hero-el font-ragmarom text-white leading-[0.95] tracking-tight"
          style={{ fontSize: 'clamp(3.3rem, min(8vw, 14vh), 8.5rem)', textShadow: '0 4px 32px rgba(0,0,0,0.55)' }}
        >
          <span className="block">{hero.title[0]}</span>
          <span className="block text-orange">{hero.title[1]}</span>
        </h1>
        <p
          className="hero-el mt-4 md:mt-6 max-w-2xl font-heebo font-medium text-white/95 leading-snug"
          style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.45rem)' }}
        >
          {hero.subtitle}
        </p>
        <div className="hero-el mt-6 md:mt-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-7">
          <Button href="#register" onClickCapture={goToRegister} size="lg" icon={ArrowLeft} glow className="self-start md:self-auto">
            {hero.cta}
          </Button>
          <p className="font-heebo font-medium text-white/85 text-[0.95rem] md:text-base leading-snug max-w-sm">{hero.urgency}</p>
        </div>
      </div>
    </section>
  )
}

function Why() {
  const ref = useReveal({ selector: '.rv', y: 44, stagger: 0.12 })
  return (
    <section ref={ref} dir="rtl" className="relative bg-surface text-navy overflow-hidden">
      <div className={`${WRAP} pt-24 md:pt-36 pb-20 md:pb-28`}>
        <h2
          className="rv mx-auto max-w-5xl text-center font-ragmarom leading-[0.98] tracking-tight"
          style={{ fontSize: 'clamp(3rem, 7.6vw, 7.25rem)' }}
        >
          {why.title[0]}
          <span className="block text-orange">{why.title[1]}</span>
        </h2>
        <p
          className="rv mx-auto mt-7 md:mt-9 max-w-2xl text-center font-heebo font-medium text-navy/75 leading-relaxed"
          style={{ fontSize: 'clamp(1.15rem, 1.6vw, 1.45rem)' }}
        >
          {why.text}
        </p>
        <img
          src={why.image}
          alt={why.imageAlt}
          width="1800"
          height="1200"
          loading="lazy"
          className="rv mt-14 md:mt-20 w-full aspect-[4/3] md:aspect-[2/1] object-cover object-[42%_60%] rounded-[1.5rem] md:rounded-[2rem]"
        />
      </div>
    </section>
  )
}

function Who() {
  const ref = useReveal({ selector: '.rv', y: 36, stagger: 0.07 })
  return (
    <section ref={ref} dir="rtl" className="bg-white text-navy">
      <div className={`${WRAP} py-20 md:py-32 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center`}>
        <div>
          <h2 className="rv ds-section-title">{who.title}</h2>
          <ul className="mt-8 md:mt-10 border-t border-navy/15">
            {who.items.map(({ text, plus }) => (
              <li
                key={text}
                className="rv flex items-center justify-between gap-4 border-b border-navy/15 py-4 md:py-5 font-heebo font-bold leading-snug"
                style={{ fontSize: 'clamp(1.15rem, 1.7vw, 1.5rem)' }}
              >
                <span>{text}</span>
                {plus && (
                  <>
                    <span className="sr-only"> — </span>
                    <span className="shrink-0 rounded-full bg-orange/15 text-orange-ink px-3.5 py-1 text-sm font-bold">{who.plusLabel}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <img
          src={who.image}
          alt={who.imageAlt}
          width="1500"
          height="1000"
          loading="lazy"
          className="rv w-full aspect-[4/3] lg:aspect-[4/5] object-cover object-[45%_50%] rounded-[1.5rem] md:rounded-[2rem]"
        />
      </div>
    </section>
  )
}

function Role() {
  const ref = useReveal({ selector: '.rv', y: 36, stagger: 0.1 })
  const big = { fontSize: 'max(min(12vw, 2.9rem), min(6.2vw, 6rem))' }
  return (
    <section ref={ref} dir="rtl" className="bg-navy text-white">
      <div className={`${WRAP} py-20 md:py-28`}>
        <h2 className="rv ds-section-title">{role.title}</h2>
        <dl className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-16">
          <div className="rv border-t border-white/25 pt-6">
            <dt className="font-heebo font-medium text-white/75 text-lg">{role.periodLabel}</dt>
            <dd>
              <Ltr className="mt-2 font-heebo font-extrabold tracking-tight leading-none tabular-nums whitespace-nowrap"><span style={big}>{role.period}</span></Ltr>
              <p className="mt-4 font-heebo text-white/85 text-lg">{role.periodNote}</p>
            </dd>
          </div>
          <div className="rv border-t border-white/25 pt-6">
            <dt className="font-heebo font-medium text-white/75 text-lg">{role.payLabel}</dt>
            <dd className="mt-2 font-heebo font-extrabold tracking-tight leading-none tabular-nums whitespace-nowrap text-orange">
              <span style={big}>{role.pay}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

/** One row on desktop; on phones it wraps 4 + 3, keeping the partners' order. */
function Partners() {
  return (
    <section dir="rtl" aria-label={partners.label} className="bg-white">
      <ul className={`${WRAP} py-10 md:py-14 flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-y-8 [--logo-h:5.25rem] sm:[--logo-h:6.5rem] lg:[--logo-h:7.5rem]`}>
        {partners.logos.map(({ name, src, width, scale }) => (
          <li key={name} className="w-1/4 lg:w-auto px-1.5 lg:px-0 flex justify-center">
            <img
              src={src}
              alt={name}
              width={width}
              height="320"
              loading="lazy"
              className="w-auto max-w-full object-contain"
              style={{ height: `calc(var(--logo-h) * ${scale})` }}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Phone-only register pill: shows after the hero, steps aside for the form. */
function StickyCta() {
  const [heroGone, setHeroGone] = useState(false)
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    const heroEl = document.getElementById('top')
    const formEl = document.getElementById('register')
    if (!heroEl || !formEl || !('IntersectionObserver' in window)) return
    const heroObs = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting), { threshold: 0.15 })
    // Also counts as "reached" once scrolled past, so it never covers the footer.
    const formObs = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting || e.boundingClientRect.top < 0))
    heroObs.observe(heroEl)
    formObs.observe(formEl)
    return () => { heroObs.disconnect(); formObs.disconnect() }
  }, [])

  const show = heroGone && !formVisible
  return (
    <div
      inert={!show}
      className={`md:hidden fixed inset-x-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-300 ease-brand ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ bottom: 'max(16px, calc(env(safe-area-inset-bottom, 0px) + 10px))' }}
    >
      <a
        href="#register"
        onClick={goToRegister}
        className={`btn-cta inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-white shadow-[0_14px_40px_-10px_rgba(255,135,20,0.75)] ${show ? 'pointer-events-auto' : ''}`}
      >
        {hero.cta}
        <ArrowLeft size={18} aria-hidden="true" />
      </a>
    </div>
  )
}
