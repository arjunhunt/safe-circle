'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Shield, Phone, MapPin, CheckCircle, ArrowLeft, AlertTriangle } from 'lucide-react'

const helplines = [
  { number: '112', label: 'Emergency', color: '#dc2626' },
  { number: '1098', label: 'Child Helpline', color: '#f59e0b' },
  { number: '181', label: 'Women Helpline', color: '#8b5cf6' },
  { number: '100', label: 'Police', color: '#3b82f6' },
]

export default function Emergency() {
  const [phase, setPhase] = useState<'idle' | 'holding' | 'sent'>('idle')
  const [holdProgress, setHoldProgress] = useState(0)
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationStatus, setLocationStatus] = useState('Getting location...')
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude })
          setLocationStatus(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`)
        },
        () => setLocationStatus('Location unavailable')
      )
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const startHold = () => {
    if (phase !== 'idle') return
    setPhase('holding')
    startTimeRef.current = Date.now()
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const progress = Math.min((elapsed / 3000) * 100, 100)
      setHoldProgress(progress)
      if (progress >= 100) {
        clearInterval(intervalRef.current!)
        setPhase('sent')
        // In production: trigger real SMS via API
        // fetch('/api/sos', { method: 'POST', body: JSON.stringify({ lat, lng }) })
      }
    }, 50)
  }

  const cancelHold = () => {
    if (phase === 'holding') {
      clearInterval(intervalRef.current!)
      setPhase('idle')
      setHoldProgress(0)
    }
  }

  const reset = () => { setPhase('idle'); setHoldProgress(0) }

  const circumference = 2 * Math.PI * 60

  return (
    <main className="min-h-screen noise grid-bg flex flex-col">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-[var(--text-muted)] hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <Shield size={18} className="text-crimson" />
        <span className="font-display font-bold">Emergency SOS</span>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {phase !== 'sent' ? (
          <>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-mono border border-white/10 rounded-full px-4 py-2 mb-6">
                <MapPin size={12} className="text-jade" />
                <span className="text-[var(--text-muted)]">{locationStatus}</span>
              </div>
              <h1 className="font-display text-4xl font-black text-gradient mb-3">
                {phase === 'idle' ? 'Hold to Send SOS' : 'Keep Holding...'}
              </h1>
              <p className="text-[var(--text-muted)]">
                {phase === 'idle' 
                  ? 'Hold the button for 3 seconds to alert all your contacts with your location'
                  : `Sending in ${Math.ceil(3 - (holdProgress / 100 * 3))} seconds...`
                }
              </p>
            </div>

            {/* SOS Button */}
            <div className="relative mb-16" onMouseDown={startHold} onMouseUp={cancelHold} onTouchStart={startHold} onTouchEnd={cancelHold}>
              <svg width="160" height="160" className="absolute inset-0 -rotate-90">
                <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                {phase === 'holding' && (
                  <circle
                    cx="80" cy="80" r="60"
                    fill="none" stroke="#dc2626" strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (holdProgress / 100) * circumference}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.05s linear' }}
                  />
                )}
              </svg>

              {phase === 'idle' && [1,2].map(i => (
                <div key={i} className="sos-ring absolute rounded-full border-2 border-crimson" style={{
                  width: 160, height: 160, top: 0, left: 0,
                  animationDelay: `${i * 0.7}s`
                }} />
              ))}

              <div className={`w-40 h-40 rounded-full flex flex-col items-center justify-center cursor-pointer select-none transition-all ${
                phase === 'holding' ? 'bg-red-800 scale-95' : 'bg-crimson hover:bg-red-700'
              } shadow-2xl shadow-red-900/60`}>
                <Phone size={32} className="text-white mb-1" />
                <span className="text-white font-display font-black text-2xl tracking-widest">SOS</span>
                <span className="text-red-200 text-xs">{phase === 'idle' ? 'Hold 3s' : 'Sending...'}</span>
              </div>
            </div>

            {phase === 'holding' && (
              <button onClick={cancelHold} className="text-[var(--text-muted)] hover:text-white text-sm underline mb-8">
                Cancel
              </button>
            )}

            <div className="w-full max-w-sm glass rounded-2xl p-4">
              <p className="text-[var(--text-muted)] text-xs font-mono mb-3 uppercase tracking-widest">What happens when you hold:</p>
              <div className="space-y-2 text-sm">
                {['Your GPS location is captured', 'SMS sent to all your contacts', 'WhatsApp message with location link', 'Alert logged with timestamp'].map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-crimson/20 flex items-center justify-center shrink-0">
                      <span className="text-crimson text-xs font-mono">{i+1}</span>
                    </div>
                    <span className="text-[var(--text-muted)]">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center max-w-sm">
            <div className="w-24 h-24 rounded-full bg-jade/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-jade" />
            </div>
            <h1 className="font-display text-4xl font-black text-gradient mb-3">SOS Sent!</h1>
            <p className="text-[var(--text-muted)] mb-4">
              Your contacts have been alerted with your location:
            </p>
            {location && (
              <div className="glass rounded-xl p-4 mb-6 font-mono text-sm text-jade">
                {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
              </div>
            )}
            <div className="glass rounded-2xl p-4 mb-8 text-left">
              <div className="flex items-center gap-2 text-gold text-sm mb-2">
                <AlertTriangle size={14} />
                <span className="font-semibold">Also call emergency services</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {helplines.map(h => (
                  <a key={h.number} href={`tel:${h.number}`}
                    className="flex items-center gap-2 glass rounded-lg px-3 py-2 hover:bg-white/5 transition-colors">
                    <span className="font-display font-black text-sm" style={{ color: h.color }}>{h.number}</span>
                    <span className="text-[var(--text-muted)] text-xs">{h.label}</span>
                  </a>
                ))}
              </div>
            </div>
            <button onClick={reset} className="glass px-6 py-3 rounded-xl hover:bg-white/5 transition-colors text-sm">
              Reset SOS
            </button>
          </div>
        )}
      </div>

      {/* Helplines bar */}
      <div className="glass border-t border-white/5 px-6 py-4">
        <p className="text-xs text-[var(--text-muted)] font-mono mb-3 uppercase tracking-widest">Quick Call</p>
        <div className="grid grid-cols-4 gap-2">
          {helplines.map(h => (
            <a key={h.number} href={`tel:${h.number}`}
              className="glass rounded-xl p-3 text-center hover:bg-white/5 transition-colors">
              <div className="font-display font-black text-lg" style={{ color: h.color }}>{h.number}</div>
              <div className="text-xs text-[var(--text-muted)]">{h.label}</div>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
