'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin, Share2, StopCircle, Navigation, Copy, Check } from 'lucide-react'

export default function Location() {
  const [active, setActive] = useState(false)
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [updates, setUpdates] = useState(0)
  const watchRef = useRef<number | null>(null)
  const shareLink = coords ? `https://safecircle.app/track/demo?lat=${coords.lat.toFixed(5)}&lng=${coords.lng.toFixed(5)}` : ''

  const startSharing = () => {
    if (!navigator.geolocation) { setError('GPS not available'); return }
    watchRef.current = navigator.geolocation.watchPosition(
      pos => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setUpdates(p => p + 1)
        setActive(true)
      },
      () => setError('Could not get location. Allow GPS permission.'),
      { enableHighAccuracy: true, maximumAge: 30000 }
    )
  }

  const stopSharing = () => {
    if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current)
    setActive(false)
    setUpdates(0)
  }

  useEffect(() => () => { if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current) }, [])

  const copyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen noise grid-bg">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-[var(--text-muted)] hover:text-white"><ArrowLeft size={20} /></Link>
        <MapPin size={18} className={active ? 'text-jade' : 'text-[var(--text-muted)]'} />
        <span className="font-display font-bold">Live Location</span>
        {active && (
          <span className="ml-auto flex items-center gap-1.5 text-xs font-mono text-jade border border-jade/30 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 bg-jade rounded-full animate-pulse" />
            LIVE · {updates} updates
          </span>
        )}
      </nav>

      <div className="max-w-md mx-auto px-6 py-12">
        <h1 className="font-display text-3xl font-black text-gradient mb-2">Share Live Location</h1>
        <p className="text-[var(--text-muted)] text-sm mb-8">Let your trusted circle know exactly where you are. One tap to start, one tap to stop.</p>

        {/* Map placeholder */}
        <div className="glass rounded-2xl overflow-hidden mb-6 aspect-video flex items-center justify-center relative">
          {coords ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="relative">
                {active && [1,2].map(i => (
                  <div key={i} className="absolute inset-0 rounded-full border-2 border-jade opacity-40 animate-ping" style={{ animationDelay: `${i * 0.5}s` }} />
                ))}
                <div className="w-8 h-8 rounded-full bg-jade flex items-center justify-center">
                  <Navigation size={16} className="text-black" />
                </div>
              </div>
              <div className="mt-4 font-mono text-sm text-jade">
                {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">GPS location captured</div>
            </div>
          ) : (
            <div className="text-center">
              <MapPin size={32} className="text-white/10 mx-auto mb-3" />
              <p className="text-[var(--text-muted)] text-sm">Start sharing to see your location</p>
            </div>
          )}
        </div>

        {error && (
          <div className="glass border border-crimson/30 rounded-xl p-4 mb-6 text-sm text-crimson">{error}</div>
        )}

        {/* Share link */}
        {active && coords && (
          <div className="glass rounded-2xl p-4 mb-6">
            <p className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-2">Share this link</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs text-jade bg-black/20 rounded-lg px-3 py-2 truncate">{shareLink}</code>
              <button onClick={copyLink} className="p-2 glass rounded-lg hover:bg-white/5 transition-colors">
                {copied ? <Check size={16} className="text-jade" /> : <Copy size={16} className="text-[var(--text-muted)]" />}
              </button>
            </div>
          </div>
        )}

        <button
          onClick={active ? stopSharing : startSharing}
          className={`w-full font-bold py-4 rounded-2xl transition-all hover:scale-105 flex items-center justify-center gap-3 text-lg ${
            active ? 'bg-crimson hover:bg-red-700 text-white' : 'bg-jade hover:bg-emerald-600 text-black'
          }`}>
          {active ? <><StopCircle size={22} /> Stop Sharing</> : <><Share2 size={22} /> Start Sharing Location</>}
        </button>

        {!active && (
          <div className="mt-8 glass rounded-2xl p-5 space-y-3">
            {['GPS captured and updated every 30 seconds', 'Shareable link sent to your contacts', 'You can stop sharing any time', 'Location history is not stored permanently'].map((s, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-jade/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-jade text-xs">✓</span>
                </div>
                <span className="text-[var(--text-muted)]">{s}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
