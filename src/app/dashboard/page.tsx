'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Shield, MapPin, Clock, Users, Phone, AlertCircle, CheckCircle, Radio } from 'lucide-react'

export default function Dashboard() {
  const [time, setTime] = useState(new Date())
  const [locationOn, setLocationOn] = useState(false)
  const [checkinSet, setCheckinSet] = useState(false)
  const [checkinMins, setCheckinMins] = useState(30)

  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(i)
  }, [])

  const cards = [
    {
      title: 'Emergency SOS',
      desc: 'Hold 3 seconds to alert all contacts with location',
      icon: AlertCircle,
      color: '#dc2626',
      glow: 'rgba(220,38,38,0.15)',
      href: '/emergency',
      cta: 'Open SOS',
      urgent: true,
    },
    {
      title: 'Trusted Contacts',
      desc: '2 contacts ready to receive alerts',
      icon: Users,
      color: '#10b981',
      glow: 'rgba(16,185,129,0.1)',
      href: '/contacts',
      cta: 'Manage',
    },
    {
      title: 'Live Location',
      desc: locationOn ? 'Sharing active — contacts can track you' : 'Share your real-time location with circle',
      icon: MapPin,
      color: '#3b82f6',
      glow: 'rgba(59,130,246,0.1)',
      href: '/location',
      cta: locationOn ? 'Stop Sharing' : 'Start Sharing',
      active: locationOn,
    },
    {
      title: 'Check-In Timer',
      desc: checkinSet ? `Check-in due in ${checkinMins} min` : 'Set a timer — get auto-alerted if missed',
      icon: Clock,
      color: '#f59e0b',
      glow: 'rgba(245,158,11,0.1)',
      href: '/checkin',
      cta: checkinSet ? 'Active ✓' : 'Set Timer',
      active: checkinSet,
    },
  ]

  return (
    <main className="min-h-screen noise grid-bg">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield size={18} className="text-crimson" />
          <span className="font-display font-bold">SafeCircle</span>
        </div>
        <div className="font-mono text-sm text-[var(--text-muted)]">
          {time.toLocaleTimeString()}
        </div>
        <Link href="/emergency" className="bg-crimson hover:bg-red-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5">
          <AlertCircle size={14} />
          SOS
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-mono text-jade mb-3">
            <Radio size={12} className="animate-pulse" />
            System Active
          </div>
          <h1 className="font-display text-3xl font-black text-gradient">Your Safety Dashboard</h1>
        </div>

        {/* Status bar */}
        <div className="glass rounded-2xl p-4 mb-6 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-jade animate-pulse" />
            <span className="text-sm text-[var(--text-muted)]">2 contacts active</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${locationOn ? 'bg-jade animate-pulse' : 'bg-white/20'}`} />
            <span className="text-sm text-[var(--text-muted)]">{locationOn ? 'Location sharing on' : 'Location off'}</span>
          </div>
        </div>

        {/* Action cards */}
        <div className="grid gap-4 mb-6">
          {cards.map((card, i) => (
            <Link key={i} href={card.href}
              className={`glass rounded-2xl p-5 flex items-center gap-5 hover:bg-white/5 transition-all group ${card.urgent ? 'border-crimson/20 border' : ''}`}
              style={{ boxShadow: card.urgent ? '0 0 30px rgba(220,38,38,0.05)' : undefined }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                style={{ background: card.glow }}>
                <card.icon size={22} style={{ color: card.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-bold mb-0.5 flex items-center gap-2">
                  {card.title}
                  {card.active && <span className="text-xs font-mono text-jade border border-jade/30 rounded-full px-2 py-0.5">LIVE</span>}
                </div>
                <div className="text-sm text-[var(--text-muted)] truncate">{card.desc}</div>
              </div>
              <div className="text-xs font-mono text-[var(--text-muted)] group-hover:text-white transition-colors shrink-0">
                {card.cta} →
              </div>
            </Link>
          ))}
        </div>

        {/* Helplines quick access */}
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-bold mb-4 flex items-center gap-2">
            <Phone size={16} className="text-gold" />
            Emergency Helplines
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { n: '112', l: 'Emergency', c: '#dc2626' },
              { n: '1098', l: 'Child', c: '#f59e0b' },
              { n: '181', l: 'Women', c: '#8b5cf6' },
              { n: '100', l: 'Police', c: '#3b82f6' },
              { n: '1091', l: 'Women Police', c: '#ec4899' },
              { n: '102', l: 'Ambulance', c: '#10b981' },
            ].map(h => (
              <a key={h.n} href={`tel:${h.n}`}
                className="glass rounded-xl p-3 text-center hover:bg-white/5 transition-all hover:scale-105">
                <div className="font-display font-black text-xl" style={{ color: h.c }}>{h.n}</div>
                <div className="text-xs text-[var(--text-muted)]">{h.l}</div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link href="/" className="text-xs text-[var(--text-muted)] hover:text-white transition-colors">← Back to home</Link>
        </div>
      </div>
    </main>
  )
}
