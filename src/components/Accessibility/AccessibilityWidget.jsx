import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import useAccessibility from '../../hooks/useAccessibility'

/* ── Inline SVG icons ─────────────────────────────────────────── */
const AccessibilityIcon = ({ size = 28, color = 'white' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    {/* Universal accessibility: person with outstretched arms in a circle */}
    <circle cx="12" cy="4.5" r="2" />
    <path d="M12 7.5c-1.5 0-4.5.5-5.5 1l.5 2c1-.4 3-.7 4-.7v3l-2.5 5.5 1.8.8L12 14.5l1.7 4.6 1.8-.8L13 12.8v-3c1 0 3 .3 4 .7l.5-2c-1-.5-4-1-5.5-1z" />
  </svg>
)

/* ── Feature definitions ──────────────────────────────────────── */
const FONT_SIZE_LABELS = ['רגיל', 'גדול', 'גדול מאוד', 'ענק']

const SECTIONS = [
  {
    title: 'תצוגה',
    features: [
      { key: 'lineHeight', label: 'ריווח בין שורות', icon: '↕' },
      { key: 'letterSpacing', label: 'ריווח בין אותיות', icon: '↔' },
      { key: 'readableFont', label: 'גופן קריא', icon: 'Aa' },
    ],
  },
  {
    title: 'צבע וניגודיות',
    features: [
      { key: 'highContrast', label: 'ניגודיות גבוהה', icon: '◑' },
      { key: 'invertColors', label: 'היפוך צבעים', icon: '🔄' },
      { key: 'grayscale', label: 'גווני אפור', icon: '◐' },
      { key: 'lightBackground', label: 'רקע בהיר', icon: '☀' },
      { key: 'highlightLinks', label: 'הדגשת קישורים', icon: '🔗' },
    ],
  },
  {
    title: 'ניווט ושימושיות',
    features: [
      { key: 'focusHighlight', label: 'הדגשת פוקוס', icon: '◻' },
      { key: 'stopAnimations', label: 'עצור אנימציות', icon: '⏸' },
      { key: 'highlightHeadings', label: 'הדגשת כותרות', icon: 'H' },
      { key: 'bigCursor', label: 'סמן גדול', icon: '↗' },
    ],
  },
]

/* ── Toggle button for a single feature ───────────────────────── */
function FeatureToggle({ icon, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      // Without this a screen reader only hears the label, never on/off.
      aria-pressed={active}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        padding: '10px 12px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        textAlign: 'right',
        fontSize: '14px',
        fontFamily: "'Heebo', Arial, sans-serif",
        lineHeight: '1.4',
        backgroundColor: active ? '#E3F2FD' : '#f5f5f5',
        color: active ? '#1565C0' : '#333',
        fontWeight: active ? 600 : 400,
        transition: 'background-color 0.15s ease, color 0.15s ease',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '18px', width: '24px', textAlign: 'center', flexShrink: 0 }}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      <span aria-hidden="true" style={{
        width: '36px',
        height: '20px',
        borderRadius: '10px',
        backgroundColor: active ? '#1565C0' : '#ccc',
        position: 'relative',
        flexShrink: 0,
        transition: 'background-color 0.15s ease',
      }}>
        <span style={{
          position: 'absolute',
          top: '2px',
          right: active ? '2px' : '16px',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          backgroundColor: '#fff',
          transition: 'right 0.15s ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </span>
    </button>
  )
}

/* ── Font size selector ───────────────────────────────────────── */
function FontSizeControl({ value, onChange }) {
  return (
    <div role="group" aria-labelledby="a11y-font-size-label" style={{ padding: '10px 12px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '8px',
        fontSize: '14px',
        fontFamily: "'Heebo', Arial, sans-serif",
        color: '#333',
      }}>
        <span aria-hidden="true" style={{ fontSize: '18px', width: '24px', textAlign: 'center' }}>א</span>
        <span id="a11y-font-size-label" style={{ flex: 1 }}>הגדלת טקסט</span>
      </div>
      <div style={{ display: 'flex', gap: '6px' }}>
        {FONT_SIZE_LABELS.map((label, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i)}
            aria-pressed={value === i}
            style={{
              flex: 1,
              padding: '6px 4px',
              // 44px minimum touch target — these measured 34px tall.
              minHeight: '44px',
              border: '2px solid',
              borderColor: value === i ? '#1565C0' : '#ddd',
              borderRadius: '6px',
              backgroundColor: value === i ? '#E3F2FD' : '#fff',
              color: value === i ? '#1565C0' : '#555',
              fontWeight: value === i ? 600 : 400,
              fontSize: '12px',
              fontFamily: "'Heebo', Arial, sans-serif",
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ── Main widget ──────────────────────────────────────────────── */
export default function AccessibilityWidget() {
  const { settings, updateSetting, resetSettings } = useAccessibility()
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)
  const triggerRef = useRef(null)

  // Closing from inside the panel (Esc, ✕, reset) hands focus back to the
  // trigger; otherwise it would fall to <body> once the panel goes inert.
  const close = useCallback((returnFocus = true) => {
    setIsOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }, [])

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target) &&
        triggerRef.current && !triggerRef.current.contains(e.target)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen])

  // Escape to close
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, close])

  // Focus trap
  useEffect(() => {
    if (!isOpen || !panelRef.current) return
    const panel = panelRef.current
    const focusable = panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first.focus()

    const trap = (e) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    panel.addEventListener('keydown', trap)
    return () => panel.removeEventListener('keydown', trap)
  }, [isOpen])

  const toggle = useCallback(() => setIsOpen(prev => !prev), [])

  // Compensating filter for the widget when invert/grayscale is active
  let compensateFilter = 'none'
  if (settings.invertColors && settings.grayscale) {
    compensateFilter = 'invert(1) hue-rotate(180deg) grayscale(1)'
  } else if (settings.invertColors) {
    compensateFilter = 'invert(1) hue-rotate(180deg)'
  } else if (settings.grayscale) {
    // Can't fully cancel parent grayscale, but widget is outside #root so unaffected
    compensateFilter = 'none'
  }

  // A floating control for visitors, portalled into <body>. Not page content,
  // and there is no <body> at build time, so the prerendered HTML leaves it out.
  if (import.meta.env.SSR) return null

  return createPortal(
    <>
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label="תפריט נגישות"
        aria-expanded={isOpen}
        aria-controls="a11y-panel"
        // .ds-fab supplies the safe-area-aware inset and the pointer-gated
        // hover (see index.css), replacing the inline mouseenter/mouseleave
        // pair that used to stay stuck after a touch tap.
        className="ds-fab ds-fab-start"
        style={{
          position: 'fixed',
          zIndex: 10000,
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          backgroundColor: '#1565C0',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-md)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
        }}
        onFocus={e => { e.currentTarget.style.outline = '3px solid #FFD600'; e.currentTarget.style.outlineOffset = '3px' }}
        onBlur={e => { e.currentTarget.style.outline = 'none' }}
      >
        <AccessibilityIcon />
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        id="a11y-panel"
        dir="rtl"
        role="dialog"
        aria-label="תפריט נגישות"
        aria-modal="true"
        // Closed = faded out but still mounted (for the transition). inert keeps
        // its 19 controls out of the Tab order and the accessibility tree.
        inert={!isOpen}
        style={{
          position: 'fixed',
          // Sits above the FAB, which itself now respects the bottom safe area.
          bottom: 'max(88px, calc(env(safe-area-inset-bottom, 0px) + 76px))',
          left: 'max(24px, calc(env(safe-area-inset-left, 0px) + 12px))',
          zIndex: 10000,
          // 320px fixed overflowed a 360px phone; 80vh overflowed a landscape
          // phone (measured: top edge cut 10px above the viewport at 390px tall).
          // Both now derive from the actual viewport.
          width: 'min(320px, calc(100vw - 48px))',
          maxHeight: 'calc(100dvh - 108px)',
          overflowY: 'auto',
          backgroundColor: '#fff',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-lg)',
          fontFamily: "'Heebo', Arial, sans-serif",
          fontSize: '16px',
          lineHeight: '1.5',
          letterSpacing: 'normal',
          color: '#1a1a1a',
          filter: compensateFilter,
          transform: isOpen ? 'translateY(0)' : 'translateY(16px)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #eee',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span aria-hidden="true" style={{ display: 'flex' }}><AccessibilityIcon size={22} color="#1565C0" /></span>
            <span style={{ fontSize: '17px', fontWeight: 700, color: '#1a1a1a' }}>אפשרויות נגישות</span>
          </div>
          <button
            type="button"
            onClick={() => close()}
            aria-label="סגירת תפריט הנגישות"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              // 44px hit area — the glyph alone measured 23×28, under the
              // minimum touch target, and this is the a11y panel of all places.
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '-8px -12px -8px 0',
              fontSize: '20px',
              color: '#666',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        {/* Font size control */}
        <FontSizeControl
          value={settings.fontSize}
          onChange={(v) => updateSetting('fontSize', v)}
        />

        <div style={{ height: '1px', backgroundColor: '#eee', margin: '4px 20px' }} />

        {/* Feature sections */}
        {SECTIONS.map((section, si) => (
          <div key={si}>
            <div style={{
              padding: '10px 20px 4px',
              fontSize: '13px',
              fontWeight: 600,
              color: '#888',
              fontFamily: "'Heebo', Arial, sans-serif",
            }}>
              {section.title}
            </div>
            <div style={{ padding: '0 8px 4px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {section.features.map((f) => (
                <FeatureToggle
                  key={f.key}
                  icon={f.icon}
                  label={f.label}
                  active={!!settings[f.key]}
                  onClick={() => updateSetting(f.key, !settings[f.key])}
                />
              ))}
            </div>
            {si < SECTIONS.length - 1 && (
              <div style={{ height: '1px', backgroundColor: '#eee', margin: '4px 20px' }} />
            )}
          </div>
        ))}

        {/* Footer */}
        <div style={{ padding: '12px 20px 16px', borderTop: '1px solid #eee', marginTop: '4px' }}>
          <button
            type="button"
            onClick={() => { resetSettings(); close() }}
            style={{
              width: '100%',
              padding: '10px',
              border: '2px solid #1565C0',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              color: '#1565C0',
              fontSize: '14px',
              fontWeight: 600,
              fontFamily: "'Heebo', Arial, sans-serif",
              cursor: 'pointer',
              marginBottom: '8px',
              transition: 'background-color 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#E3F2FD' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            איפוס הגדרות
          </button>
          {/* A real page (/accessibility), not a modal — the regulation wants the
              statement somewhere prominent, and the footer links there too. */}
          <a
            href="/accessibility"
            onClick={() => close(false)}
            style={{
              display: 'block',
              width: '100%',
              padding: '6px',
              color: '#1565C0',
              fontSize: '13px',
              fontFamily: "'Heebo', Arial, sans-serif",
              textAlign: 'center',
              textDecoration: 'underline',
            }}
          >
            הצהרת נגישות
          </a>
        </div>
      </div>
    </>,
    document.body
  )
}
