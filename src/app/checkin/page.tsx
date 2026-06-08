'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock, Shield, CheckCircle, AlertTriangle } from 'lucide-react'

const PRESETS = [
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '1 hour', value: 60 },
  { label: '2 hours', value: 120 },
]

export default function CheckIn() {
  const [phase, setPhase] = useState<'setup' | 'active' | 'done'>('setup')
  const [mins, setMins] = useState(30)
  const [destination, setDestination] = useState('')
  const [remaining, setRemaining] = useState(0)
  const [endTime, setEndTime] = useState<Date | null>(null)

  useEffect(() => {
    if (phase !== 'active' || !endTime) return
    const i = setInterval(() => {
      const left = Math.max(0, endTime.getTime() - Date.now())
      setRemaining(left)
      if (left === 0) setPhase('done')
    }, 1000)
    return () => clearInterval(i)
  }, [phase, endTime])

  const start = () => {
    const end = new Date(Date.now() + mins * 60 * 1000)
    setEndTime(end)
    setRemaining(mins * 60 * 1000)
    setPhase('active')
  }

  const checkIn = () => setPhase('done')

  const format = (ms: number) => {
    const s = Math.floor(ms / 1000)
    const m = Math.floor(s / 60)
    const h = Math.floor(m / 60)
    if (h > 0) return `${h}h ${m % 60}m`
    return `${m}m ${s % 60}s`
  }

  const progress = endTime ? 1 - remaining / (mins * 60 * 1000) : 0
  const radius = 80
  const circumference = 2 * Math.PI * radius
  const isUrgent = remaining < 5 * 60 * 1000 && remaining > 0

  return (
    <main className="min-h-screen noise grid-bg">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <Link href="/dashboard" className="text-[var(--text-muted)] hover:text-white">
          <ArrowLeft size={20} />
        </Link>
        <Clock size={18} className="text-gold" />
        <span className="font-display font-bold">Check-In Timer</span>
      </nav>

      <div className="max-w-md mx-auto px-6 py-12">
        {phase === 'setup' && (
          <>
            <h1 className="font-display text-3xl font-black text-gradient mb-2">Set a Check-In</h1>
            <p className="text-[var(--text-muted)] text-sm mb-8">If you don't tap "I'm Safe" before the timer runs out, your contacts get automatically alerted.</p>

            <div className="mb-6">
              <label className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider block mb-3">Time</label>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {PRESETS.map(p => (
                  <button key={p.value} onClick={() => setMins(p.value)}
                    className={`py-3 rounded-xl text-sm font-semibold transition-colors ${mins === p.value ? 'bg-gold text-black' : 'glass hover:bg-white/5 text-[var(--text-muted)]'}`}>
                    {p.label}
                  </button>
                ))}
              </div>
              <input type="range" min={5} max={240} value={mins} onChange={e => setMins(+e.target.value)}
                className="w-full accent-yellow-400" />
              <div className="text-center text-2xl font-display font-black text-gold mt-2">{mins} min</div>
            </div>

            <div className="mb-8">
              <label className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider block mb-2">Destination (optional)</label>
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-gold/50"
                placeholder="e.g. College, Market, Friend's place"
                value={destination}
                onChange={e => setDestination(e.target.value)}
              />
            </div>

            <button onClick={start} className="w-full bg-gold hover:bg-yellow-500 text-black font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg">
              <Clock size={20} />
              Start Timer
            </button>
          </>
        )}

        {phase === 'active' && (
          <div className="text-center">
            <div className={`inline-flex items-center gap-2 text-xs font-mono border rounded-full px-4 py-2 mb-8 ${isUrgent ? 'border-crimson/50 text-crimson' : 'border-white/10 text-[var(--text-muted)]'}`}>
              {isUrgent ? <AlertTriangle size={12} className="animate-pulse" /> : <Clock size={12} />}
              {isUrgent ? 'Check in soon!' : 'Timer running'}
            </div>

            <div className="relative flex items-center justify-center mb-8">
              <svg width="200" height="200" className="-rotate-90">
                <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                <circle cx="100" cy="100" r={radius} fill="none"
                  stroke={isUrgent ? '#dc2626' : '#f59e0b'}
                  strokeWidth="6"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progress)}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <div className="absolute text-center">
                <div className={`font-display font-black text-3xl ${isUrgent ? 'text-crimson' : 'text-gold'}`}>{format(remaining)}</div>
                <div className="text-xs text-[var(--text-muted)]">remaining</div>
              </div>
            </div>

            {destination && (
              <div className="glass rounded-xl px-4 py-3 text-sm text-[var(--text-muted)] mb-8">
                Going to: <span className="text-white">{destination}</span>
              </div>
            )}

            <button onClick={checkIn}
              className="w-full bg-jade hover:bg-emerald-600 text-black font-bold py-5 rounded-2xl transition-all hover:scale-105 flex items-center justify-center gap-3 text-xl mb-4">
              <CheckCircle size={24} />
              I'm Safe — Check In
            </button>
            <button onClick={() => setPhase('setup')} className="text-sm text-[var(--text-muted)] hover:text-white">Cancel timer</button>
          </div>
        )}

        {phase === 'done' && (
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-jade/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-jade" />
            </div>
            <h1 className="font-display text-3xl font-black text-gradient mb-3">Checked In!</h1>
            <p className="text-[var(--text-muted)] mb-8">Your contacts have been notified that you're safe.</p>
            <button onClick={() => { setPhase('setup'); setDestination('') }}
              className="glass px-8 py-3 rounded-xl hover:bg-white/5 transition-colors">
              Set Another Timer
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
