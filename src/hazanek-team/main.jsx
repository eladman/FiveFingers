import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import HazanekTeamApp from './HazanekTeamApp.jsx'
import { captureAttribution } from '../lib/attribution.js'
import { initConsent } from '../lib/consent.js'
import { emptyRoot } from '../lib/prerendered.js'

// Same start-up as /hazanek: keep UTM tags, consent-gated GTM, page-view counter.
captureAttribution()
initConsent()
import('../lib/visits.js').then((m) => m.initAnalytics()).catch(() => {})

createRoot(emptyRoot()).render(
  <StrictMode>
    <HazanekTeamApp />
  </StrictMode>,
)
