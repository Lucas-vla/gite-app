import { useState } from 'react'
import { config } from '../config.js'

const C = { cream: '#f4eee3', dark: '#16201e', ink: '#2a2520', orange: '#f97316', muted: '#8a7e70' }

const fieldStyle = {
  width: '100%', border: '1px solid #ddd3c3', borderRadius: 12,
  padding: '12px 14px', fontSize: 14, color: C.ink, background: '#faf7f1', outline: 'none',
}
const labelSpan = {
  display: 'block', fontSize: 11, letterSpacing: '0.16em',
  textTransform: 'uppercase', color: C.muted, marginBottom: 8,
}

// La clé est considérée "non configurée" tant qu'on n'a pas remplacé le placeholder.
function keyConfigured() {
  const k = (config.web3formsAccessKey || '').trim()
  return k && !k.startsWith('VOTRE_')
}

export default function ReservationForm({ t }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    // --- Repli sans configuration : ouvre le client mail du visiteur --------
    if (!keyConfigured()) {
      const body = [
        `${t.book.arrival}: ${data.arrival || '-'}`,
        `${t.book.departure}: ${data.departure || '-'}`,
        `${t.book.guests}: ${data.guests || '-'}`,
        `${t.book.name}: ${data.name || '-'}`,
        `${t.book.email}: ${data.email || '-'}`,
        '',
        `${t.book.message}:`,
        data.message || '-',
      ].join('\n')
      window.location.href =
        `mailto:${config.ownerEmail}` +
        `?subject=${encodeURIComponent(config.emailSubject)}` +
        `&body=${encodeURIComponent(body)}`
      setStatus('sent')
      form.reset()
      return
    }

    // --- Envoi réel via Web3Forms ------------------------------------------
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: config.web3formsAccessKey,
          subject: config.emailSubject,
          from_name: 'Site Mélèze Lodge',
          replyto: data.email,
          // Champs lisibles dans l'email reçu :
          [t.book.arrival]: data.arrival,
          [t.book.departure]: data.departure,
          [t.book.guests]: data.guests,
          [t.book.name]: data.name,
          [t.book.email]: data.email,
          [t.book.message]: data.message,
        }),
      })
      const json = await res.json()
      if (json.success) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div style={{ minHeight: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: C.ink }}>
        <div style={{ width: 62, height: 62, borderRadius: 18, background: C.dark, color: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 22 }}>✓</div>
        <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 400, fontSize: 24, margin: '0 0 12px' }}>{t.book.sentTitle}</h3>
        <p style={{ fontSize: 15, color: '#6e6256', maxWidth: 320, lineHeight: 1.7, margin: '0 0 26px' }}>{t.book.sentBody}</p>
        <button onClick={() => setStatus('idle')} style={{ background: 'none', border: '1px solid #c9bfaf', color: '#3a332c', borderRadius: 13, padding: '11px 22px', fontSize: 13, letterSpacing: '0.06em', cursor: 'pointer' }}>
          {t.book.again}
        </button>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={handleSubmit} style={{ color: C.ink }}>
      <div className="mz-form-row-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
        <label style={{ display: 'block' }}>
          <span style={labelSpan}>{t.book.arrival}</span>
          <input className="mz-field" name="arrival" type="date" required style={fieldStyle} />
        </label>
        <label style={{ display: 'block' }}>
          <span style={labelSpan}>{t.book.departure}</span>
          <input className="mz-field" name="departure" type="date" required style={fieldStyle} />
        </label>
        <label style={{ display: 'block' }}>
          <span style={labelSpan}>{t.book.guests}</span>
          <select className="mz-field" name="guests" style={fieldStyle}>
            <option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option>
          </select>
        </label>
      </div>

      <div className="mz-form-row-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <label style={{ display: 'block' }}>
          <span style={labelSpan}>{t.book.name}</span>
          <input className="mz-field" name="name" type="text" required placeholder={t.book.namePh} style={fieldStyle} />
        </label>
        <label style={{ display: 'block' }}>
          <span style={labelSpan}>{t.book.email}</span>
          <input className="mz-field" name="email" type="email" required placeholder={t.book.emailPh} style={fieldStyle} />
        </label>
      </div>

      <label style={{ display: 'block', marginBottom: 24 }}>
        <span style={labelSpan}>{t.book.message}</span>
        <textarea className="mz-field" name="message" rows={2} placeholder={t.book.messagePh} style={{ ...fieldStyle, resize: 'vertical' }} />
      </label>

      {status === 'error' && (
        <p style={{ color: '#b91c1c', fontSize: 13, margin: '0 0 16px' }}>{t.book.error}</p>
      )}

      <button
        type="submit"
        className="mz-btn-orange"
        disabled={sending}
        style={{ width: '100%', background: C.orange, color: '#101715', border: 'none', borderRadius: 14, padding: 16, fontSize: 13, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', cursor: sending ? 'wait' : 'pointer', opacity: sending ? 0.7 : 1 }}
      >
        {sending ? t.book.sending : t.book.submit}
      </button>
    </form>
  )
}
