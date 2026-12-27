import { useEffect, useRef, useState } from 'react'
import { Check, Phone } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { GlowField, SelectField, SubmitButton } from '../components/contactFields'
import { getAttribution, getAttributionJson, newLeadId } from '../lib/attribution'
import { trackEvent } from '../lib/consent'
import { register, PRODUCT_TYPE, CONTACT } from './content'

const INITIAL = { name: '', phone: '', age: '', military: '', experience: '', availability: '' }
const L = register.labels

/**
 * Same webhook and payload shape as src/components/ContactModal.jsx.
 *
 * Make's jobs route only carries `experience` through to its email, so every
 * screening answer is written into that one field as labelled lines; the raw
 * answers go along separately too. The brief asks for no email address, so
 * `email` is sent empty.
 */
async function sendLead(form, leadId) {
  const details = {
    [L.age]: form.age,
    [L.military]: form.military,
    [L.experience]: form.experience,
    [L.availability]: form.availability,
  }
  const payload = {
    name: form.name,
    phone: form.phone,
    email: '',
    productType: PRODUCT_TYPE,
    age: form.age,
    military: form.military,
    availability: form.availability,
    experience: Object.entries(details).map(([k, v]) => `${k}: ${v}`).join('\n'),
    details,
    submittedAt: new Date().toISOString(),
    source: 'fivefingers-website',
    pageUrl: window.location.href,
    leadId,
    attribution: getAttribution(),
    attributionJson: getAttributionJson(),
  }

  const webhookUrl = import.meta.env.VITE_MAKE_WEBHOOK_URL
  if (!webhookUrl) {
    console.warn('VITE_MAKE_WEBHOOK_URL not set — skipping Make webhook.')
    await new Promise((r) => setTimeout(r, 900))
    return
  }
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
}

/** Form on the right, sunset run filling the other half edge to edge. */
export default function Register() {
  const ref = useReveal({ selector: '.rv', y: 36, stagger: 0.1 })
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const successRef = useRef(null)

  // The form is replaced by a much shorter message: bring it into view and
  // hand it focus, so nobody is left looking at the footer.
  useEffect(() => {
    if (status !== 'success') return
    successRef.current?.focus({ preventScroll: true })
    successRef.current?.scrollIntoView({ block: 'center' })
  }, [status])

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const field = (name) => ({ name, label: L[name], value: form[name], onChange, required: true })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    const leadId = newLeadId()
    try {
      await sendLead(form, leadId)
      setStatus('success')
      // GTM "Lead" conversion. Never pass personal details here.
      trackEvent('lead_submitted', { lead_id: leadId, form_name: 'hazanek-team', product_type: PRODUCT_TYPE })
    } catch (err) {
      console.error('Hazanek team form submission failed:', err)
      setStatus('error')
    }
  }

  return (
    <section ref={ref} id="register" dir="rtl" className="relative bg-surface text-navy lg:grid lg:grid-cols-2">
      <div className="px-5 sm:px-8 md:px-12 py-16 md:py-24 lg:order-1 lg:pr-[max(3rem,calc((100vw-1280px)/2+3rem))] lg:pl-16">
        <h2 className="rv ds-section-title">{register.title}</h2>
        {status === 'success' ? (
          <div ref={successRef} tabIndex={-1} role="status" className="mt-10 outline-none">
            <span className="w-16 h-16 rounded-full bg-orange flex items-center justify-center">
              <Check size={32} className="text-white" strokeWidth={3} aria-hidden="true" />
            </span>
            <p className="mt-6 max-w-md font-heebo font-bold text-2xl leading-snug">{register.success}</p>
          </div>
        ) : (
          <>
            <p className="rv mt-5 max-w-lg font-heebo font-medium text-navy/75 text-lg leading-relaxed">{register.text}</p>
            <form onSubmit={onSubmit} className="rv mt-8 flex flex-col gap-5">
              <GlowField {...field('name')} type="text" autoComplete="name" />
              <div className="grid grid-cols-[1fr_6.5rem] gap-4">
                <GlowField {...field('phone')} type="tel" autoComplete="tel" dir="ltr" />
                <GlowField {...field('age')} type="number" />
              </div>
              <GlowField {...field('military')} type="text" />
              <GlowField {...field('experience')} type="textarea" />
              <SelectField {...field('availability')} options={['כן', 'לא']} />
              <SubmitButton loading={status === 'loading'} label={register.submit} />
              {status === 'error' && (
                <p role="alert" className="text-sm leading-relaxed text-[#b42318]">
                  {register.error}{' '}
                  <a href={CONTACT.href} dir="ltr" className="font-bold underline underline-offset-4">{CONTACT.phone}</a>
                </p>
              )}
              <p className="text-xs text-navy/65 leading-relaxed">
                בשליחת הטופס אתם מאשרים שצוות חמש אצבעות ייצור איתכם קשר.{' '}
                <a href="/privacy" className="underline underline-offset-2 hover:text-navy">מדיניות הפרטיות</a>
              </p>
            </form>
          </>
        )}
        <p className="rv mt-8 pt-6 border-t border-navy/15 flex flex-wrap items-center gap-x-3 gap-y-1 font-heebo text-navy/75">
          {register.directLabel}
          <a href={CONTACT.href} className="inline-flex items-center gap-2 py-2 font-extrabold text-xl text-navy underline-offset-4 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange">
            <Phone size={18} className="text-orange-ink" aria-hidden="true" />
            <span dir="ltr">{CONTACT.phone}</span>
          </a>
        </p>
      </div>
      <div className="relative aspect-[4/3] lg:aspect-auto lg:order-2">
        <img src={register.image} alt={register.imageAlt} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[46%_50%] lg:object-[21%_50%]" />
      </div>
    </section>
  )
}
