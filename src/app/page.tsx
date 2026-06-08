'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Shield, MapPin, Bell, Users, Phone, ChevronRight, AlertCircle, Clock, Radio } from 'lucide-react'

const t = {
  en: {
    tagline: 'Your safety, always on.',
    hero: ['Safety that', 'actually works.'],
    sub: 'Real SOS alerts via SMS. Live location sharing. Trusted contacts. Built for India — in Hindi and English.',
    cta: 'Set Up My Circle',
    learnMore: 'See How It Works',
    features: 'What Makes Us Different',
    realSOS: 'Real SOS',
    realSOSDesc: 'Hold 3 seconds — real SMS/WhatsApp sent to all contacts with your live GPS location. Not a demo.',
    liveLocation: 'Live Location',
    liveLocationDesc: 'Share a live tracking link with anyone. Updates every 30 seconds. One tap to stop.',
    checkIn: 'Check-In Timer',
    checkInDesc: "Set a check-in time. If you don't tap in, your contacts get auto-alerted. No action needed.",
    helplines: 'India Helplines',
    helplinesDesc: 'One-tap access to 112, 1098 CHILDLINE, 181 Women Helpline, and more. Always visible.',
    hindi: 'Hindi + English',
    hindiDesc: 'Full app in Hindi and English. Switch any time. Because safety should work in your language.',
    realBackend: 'Real Backend',
    realBackendDesc: 'Powered by a real database. Your contacts, alerts, and location sessions are actually saved.',
    howTitle: 'How It Works',
    step1: 'Add trusted contacts',
    step1d: 'Add family or friends who should be alerted in an emergency.',
    step2: 'Hold SOS or set check-in',
    step2d: 'Trigger an alert instantly or set a timer before your journey.',
    step3: 'Contacts get real alerts',
    step3d: 'SMS with your exact GPS location sent immediately.',
    helplineTitle: 'India Emergency Helplines',
    lang: 'हिंदी',
  },
  hi: {
    tagline: 'आपकी सुरक्षा, हमेशा चालू।',
    hero: ['सुरक्षा जो', 'सच में काम करती है।'],
    sub: 'असली SOS अलर्ट SMS से। लाइव लोकेशन शेयरिंग। भरोसेमंद संपर्क। भारत के लिए बना — हिंदी और अंग्रेजी में।',
    cta: 'मेरा Circle सेट करें',
    learnMore: 'देखें कैसे काम करता है',
    features: 'हम क्यों अलग हैं',
    realSOS: 'असली SOS',
    realSOSDesc: '3 सेकंड दबाएं — सभी संपर्कों को SMS/WhatsApp भेजा जाएगा आपकी GPS लोकेशन के साथ।',
    liveLocation: 'लाइव लोकेशन',
    liveLocationDesc: 'किसी के साथ भी लाइव ट्रैकिंग लिंक शेयर करें। हर 30 सेकंड में अपडेट।',
    checkIn: 'चेक-इन टाइमर',
    checkInDesc: 'चेक-इन समय सेट करें। अगर आप नहीं करते, तो संपर्कों को अलर्ट मिलेगा।',
    helplines: 'भारत हेल्पलाइन',
    helplinesDesc: '112, 1098 CHILDLINE, 181 महिला हेल्पलाइन — एक टैप में।',
    hindi: 'हिंदी + अंग्रेजी',
    hindiDesc: 'पूरा ऐप हिंदी और अंग्रेजी में। क्योंकि सुरक्षा आपकी भाषा में होनी चाहिए।',
    realBackend: 'असली डेटाबेस',
    realBackendDesc: 'आपके संपर्क, अलर्ट और लोकेशन सत्र वास्तव में सहेजे जाते हैं।',
    howTitle: 'कैसे काम करता है',
    step1: 'भरोसेमंद संपर्क जोड़ें',
    step1d: 'परिवार या दोस्तों को जोड़ें जिन्हें आपात स्थिति में अलर्ट मिलना चाहिए।',
    step2: 'SOS दबाएं या चेक-इन सेट करें',
    step2d: 'तुरंत अलर्ट करें या यात्रा से पहले टाइमर सेट करें।',
    step3: 'संपर्कों को असली अलर्ट मिलता है',
    step3d: 'आपकी सटीक GPS लोकेशन के साथ SMS तुरंत भेजा जाता है।',
    helplineTitle: 'भारत आपातकालीन हेल्पलाइन',
    lang: 'English',
  }
}

const helplines = [
  { number: '112', label: { en: 'Emergency', hi: 'आपातकाल' }, color: '#dc2626' },
  { number: '1098', label: { en: 'Child Helpline', hi: 'बाल सेवा' }, color: '#f59e0b' },
  { number: '181', label: { en: 'Women Helpline', hi: 'महिला सेवा' }, color: '#8b5cf6' },
  { number: '100', label: { en: 'Police', hi: 'पुलिस' }, color: '#3b82f6' },
  { number: '1091', label: { en: 'Women Police', hi: 'महिला पुलिस' }, color: '#ec4899' },
  { number: '102', label: { en: 'Ambulance', hi: 'एम्बुलेंस' }, color: '#10b981' },
]

export default function Home() {
  const [lang, setLang] = useState<'en' | 'hi'>('en')
  const [tick, setTick] = useState(0)
  const tx = t[lang]

  useEffect(() => {
    const i = setInterval(() => setTick(p => p + 1), 2000)
    return () => clearInterval(i)
  }, [])

  const features = [
    { icon: AlertCircle, title: tx.realSOS, desc: tx.realSOSDesc, color: '#dc2626', glow: 'rgba(220,38,38,0.15)' },
    { icon: MapPin, title: tx.liveLocation, desc: tx.liveLocationDesc, color: '#10b981', glow: 'rgba(16,185,129,0.15)' },
    { icon: Clock, title: tx.checkIn, desc: tx.checkInDesc, color: '#f59e0b', glow: 'rgba(245,158,11,0.15)' },
    { icon: Phone, title: tx.helplines, desc: tx.helplinesDesc, color: '#3b82f6', glow: 'rgba(59,130,246,0.15)' },
    { icon: Radio, title: tx.hindi, desc: tx.hindiDesc, color: '#8b5cf6', glow: 'rgba(139,92,246,0.15)' },
    { icon: Shield, title: tx.realBackend, desc: tx.realBackendDesc, color: '#ec4899', glow: 'rgba(236,72,153,0.15)' },
  ]

  return (
    <main className="min-h-screen noise grid-bg">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-crimson flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">SafeCircle</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-[var(--text-muted)]">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#helplines" className="hover:text-white transition-colors">Helplines</Link>
            <Link href="/contacts" className="hover:text-white transition-colors">Contacts</Link>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(l => l === 'en' ? 'hi' : 'en')}
              className="text-xs px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 transition-colors text-[var(--text-muted)] hover:text-white font-mono"
            >
              {tx.lang}
            </button>
            <Link href="/emergency" className="bg-crimson hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5">
              <AlertCircle size={14} />
              SOS
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] border border-white/10 rounded-full px-4 py-2 mb-8">
            <span className="w-1.5 h-1.5 bg-jade rounded-full animate-pulse" />
            {tx.tagline}
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-black leading-none mb-6 tracking-tighter">
            <span className="text-gradient">{tx.hero[0]}</span>
            <br />
            <span className="text-crimson-gradient">{tx.hero[1]}</span>
          </h1>

          <p className="text-[var(--text-muted)] text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            {tx.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="bg-crimson hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 text-base">
              <Shield size={18} />
              {tx.cta}
              <ChevronRight size={16} />
            </Link>
            <Link href="#how" className="glass text-white font-medium px-8 py-4 rounded-xl transition-all hover:bg-white/5 flex items-center justify-center gap-2 text-base">
              {tx.learnMore}
            </Link>
          </div>
        </div>

        {/* Animated SOS visual */}
        <div className="mt-24 flex justify-center">
          <div className="relative w-48 h-48 flex items-center justify-center">
            {[1,2,3].map(i => (
              <div key={i} className="sos-ring absolute w-full h-full" style={{ animationDelay: `${i * 0.6}s` }} />
            ))}
            <div className="w-32 h-32 rounded-full bg-crimson flex flex-col items-center justify-center shadow-2xl shadow-red-900/50 cursor-pointer hover:scale-105 transition-transform">
              <Phone size={28} className="text-white mb-1" />
              <span className="text-white font-display font-black text-xl tracking-widest">SOS</span>
              <span className="text-red-200 text-xs mt-0.5">Hold 3s</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-black text-gradient mb-4">{tx.features}</h2>
          <div className="w-16 h-1 bg-crimson mx-auto rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={i} className="glass rounded-2xl p-6 hover:bg-white/5 transition-all group" style={{ boxShadow: `0 0 0 0 ${f.glow}` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: f.glow }}>
                <f.icon size={20} style={{ color: f.color }} />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-black text-gradient mb-4">{tx.howTitle}</h2>
        </div>
        <div className="space-y-6">
          {[
            { n: '01', title: tx.step1, desc: tx.step1d, icon: Users, color: '#10b981' },
            { n: '02', title: tx.step2, desc: tx.step2d, icon: AlertCircle, color: '#dc2626' },
            { n: '03', title: tx.step3, desc: tx.step3d, icon: Bell, color: '#f59e0b' },
          ].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6 flex items-start gap-6">
              <div className="font-mono text-4xl font-black text-white/10 shrink-0 w-16">{s.n}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <s.icon size={18} style={{ color: s.color }} />
                  <h3 className="font-display font-bold text-lg">{s.title}</h3>
                </div>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Helplines */}
      <section id="helplines" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-black text-gradient mb-4">{tx.helplineTitle}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {helplines.map((h, i) => (
            <a key={i} href={`tel:${h.number}`} className="glass rounded-2xl p-4 text-center hover:bg-white/5 transition-all hover:scale-105 group">
              <div className="font-display font-black text-2xl mb-1" style={{ color: h.color }}>{h.number}</div>
              <div className="text-xs text-[var(--text-muted)] group-hover:text-white transition-colors">{h.label[lang]}</div>
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 max-w-3xl mx-auto text-center">
        <div className="glass rounded-3xl p-12">
          <Shield size={40} className="text-crimson mx-auto mb-6" />
          <h2 className="font-display text-4xl font-black text-gradient mb-4">Stay Prepared. Stay Safe.</h2>
          <p className="text-[var(--text-muted)] mb-8">Add your trusted contacts and enable location sharing. Takes 2 minutes.</p>
          <Link href="/dashboard" className="bg-crimson hover:bg-red-700 text-white font-semibold px-10 py-4 rounded-xl transition-all hover:scale-105 inline-flex items-center gap-2">
            <Shield size={18} />
            {tx.cta}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--text-muted)] text-sm">
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-crimson" />
            <span className="font-display font-bold text-white">SafeCircle</span>
            <span>— Built for India</span>
          </div>
          <div className="flex gap-6">
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Link href="/contacts" className="hover:text-white transition-colors">Contacts</Link>
            <Link href="/emergency" className="hover:text-white transition-colors text-crimson">Emergency SOS</Link>
          </div>
          <div>© 2024 SafeCircle</div>
        </div>
      </footer>
    </main>
  )
}
