'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Shield, ChevronDown } from 'lucide-react'

const tips = {
  en: {
    categories: [
      {
        id: 'commute',
        label: '🚌 On the Go',
        color: '#3b82f6',
        items: [
          { title: 'Share your journey', body: 'Before leaving, share your destination and ETA with at least one trusted contact. Use the Check-In timer in SafeCircle.' },
          { title: 'Note the cab details', body: 'For Ola, Uber, or local autos — screenshot the vehicle number and driver photo and send it to a contact before you start the trip.' },
          { title: 'Sit strategically', body: 'In public transport, prefer seats near the driver or conductor. Avoid isolated compartments, especially at night.' },
          { title: 'Trust your gut', body: 'If something feels wrong — a driver taking a wrong route, someone following you — call someone immediately and speak loudly.' },
        ]
      },
      {
        id: 'digital',
        label: '💻 Digital Safety',
        color: '#8b5cf6',
        items: [
          { title: 'Fake job offers', body: 'Verify every job offer before responding. Check the company on the MCA website. Legitimate employers never ask for money upfront.' },
          { title: 'Protect your location', body: "Don't share your live location on social media or with people you've just met online. Only share with people you trust in real life." },
          { title: 'Strong, unique passwords', body: 'Use a different password for every important account. Use a password manager. Enable 2FA on WhatsApp, email, and banking apps.' },
          { title: 'Screenshot harassment', body: 'If you receive threatening messages or images — screenshot and preserve them before blocking. They are evidence.' },
        ]
      },
      {
        id: 'home',
        label: '🏠 At Home',
        color: '#10b981',
        items: [
          { title: 'Know your neighbors', body: "Build a relationship with 2–3 trusted neighbors. In an emergency, being able to call on someone nearby can be life-saving." },
          { title: 'Visible address', body: 'Make sure your house number or flat number is clearly visible. This helps emergency responders find you faster.' },
          { title: 'Emergency kit', body: 'Keep a small kit with torch, whistle, basic first aid, emergency numbers written on paper, and some cash — accessible in under a minute.' },
          { title: 'Domestic violence resources', body: 'If you or someone you know is in an unsafe home situation — call 181 (Women Helpline) or 112. You do not have to face it alone.' },
        ]
      },
      {
        id: 'police',
        label: '🏛️ At the Police Station',
        color: '#f59e0b',
        items: [
          { title: 'You have the right to file an FIR', body: 'Police cannot refuse to register an FIR for a cognisable offence. If refused, you can approach the Superintendent of Police or file online at your state police portal.' },
          { title: 'Zero FIR', body: 'You can file an FIR at ANY police station, regardless of where the incident happened. They must transfer it to the correct jurisdiction.' },
          { title: 'Bring a witness', body: 'If possible, bring a trusted person with you to the police station. Their presence helps ensure proper treatment and documentation.' },
          { title: 'Get a copy', body: 'Always ask for — and keep — a copy of your FIR. You are legally entitled to a free copy under Section 154(2) CrPC.' },
        ]
      },
    ]
  },
  hi: {
    categories: [
      {
        id: 'commute',
        label: '🚌 सफर में',
        color: '#3b82f6',
        items: [
          { title: 'अपना रास्ता बताएं', body: 'निकलने से पहले, अपनी मंजिल और ETA किसी भरोसेमंद को बताएं। SafeCircle में Check-In टाइमर लगाएं।' },
          { title: 'कैब की जानकारी नोट करें', body: 'Ola, Uber या ऑटो के लिए — वाहन नंबर और ड्राइवर की फोटो का स्क्रीनशॉट लेकर किसी को भेजें।' },
          { title: 'सुरक्षित जगह बैठें', body: 'सार्वजनिक परिवहन में ड्राइवर के पास बैठें। रात में अकेले डिब्बे या कोने से बचें।' },
          { title: 'अपनी भावना पर भरोसा करें', body: 'अगर कुछ गलत लगे — गलत रास्ता, कोई पीछे आ रहा हो — तुरंत किसी को फोन करें और ज़ोर से बात करें।' },
        ]
      },
      {
        id: 'police',
        label: '🏛️ थाने में',
        color: '#f59e0b',
        items: [
          { title: 'FIR दर्ज कराने का अधिकार', body: 'पुलिस संज्ञेय अपराध की FIR दर्ज करने से मना नहीं कर सकती। मना करने पर SP से मिलें या ऑनलाइन FIR दर्ज करें।' },
          { title: 'Zero FIR', body: 'किसी भी थाने में FIR दर्ज कर सकते हैं, चाहे घटना कहीं भी हुई हो।' },
          { title: 'गवाह साथ लाएं', body: 'हो सके तो किसी भरोसेमंद को साथ लेकर जाएं। इससे सही व्यवहार और दस्तावेजीकरण सुनिश्चित होता है।' },
          { title: 'FIR की कॉपी लें', body: 'हमेशा FIR की एक कॉपी मांगें। धारा 154(2) CrPC के तहत आप मुफ्त कॉपी पाने के हकदार हैं।' },
        ]
      },
    ]
  }
}

export default function SafetyTips() {
  const [lang, setLang] = useState<'en' | 'hi'>('en')
  const [open, setOpen] = useState<string | null>('commute')
  const [openItem, setOpenItem] = useState<string | null>(null)

  const data = tips[lang]

  return (
    <main className="min-h-screen noise grid-bg">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-[var(--text-muted)] hover:text-white"><ArrowLeft size={20} /></Link>
          <Shield size={18} className="text-gold" />
          <span className="font-display font-bold">Safety Tips</span>
        </div>
        <button onClick={() => setLang(l => l === 'en' ? 'hi' : 'en')}
          className="text-xs px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 font-mono text-[var(--text-muted)] hover:text-white transition-colors">
          {lang === 'en' ? 'हिंदी' : 'English'}
        </button>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="font-display text-3xl font-black text-gradient mb-2">
          {lang === 'en' ? 'Safety Knowledge' : 'सुरक्षा ज्ञान'}
        </h1>
        <p className="text-[var(--text-muted)] text-sm mb-8">
          {lang === 'en' ? 'Practical, India-specific advice to keep you safe every day.' : 'रोज़ाना सुरक्षित रहने के लिए व्यावहारिक सलाह।'}
        </p>

        <div className="space-y-3">
          {data.categories.map(cat => (
            <div key={cat.id} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === cat.id ? null : cat.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                  <span className="font-display font-bold">{cat.label}</span>
                  <span className="text-xs text-[var(--text-muted)] font-mono">{cat.items.length} tips</span>
                </div>
                <ChevronDown size={16} className={`text-[var(--text-muted)] transition-transform ${open === cat.id ? 'rotate-180' : ''}`} />
              </button>

              {open === cat.id && (
                <div className="border-t border-white/5 divide-y divide-white/5">
                  {cat.items.map((item, i) => {
                    const key = `${cat.id}-${i}`
                    return (
                      <div key={key}>
                        <button
                          onClick={() => setOpenItem(openItem === key ? null : key)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/3 transition-colors">
                          <span className="text-sm font-medium">{item.title}</span>
                          <ChevronDown size={14} className={`text-[var(--text-muted)] shrink-0 ml-4 transition-transform ${openItem === key ? 'rotate-180' : ''}`} />
                        </button>
                        {openItem === key && (
                          <div className="px-6 pb-4">
                            <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.body}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Helplines reminder */}
        <div className="mt-8 glass rounded-2xl p-5">
          <h3 className="font-display font-bold mb-4">
            {lang === 'en' ? '📞 Quick Helplines' : '📞 त्वरित हेल्पलाइन'}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { n: '112', l: { en: 'Emergency', hi: 'आपातकाल' }, c: '#dc2626' },
              { n: '1098', l: { en: 'Child', hi: 'बाल सेवा' }, c: '#f59e0b' },
              { n: '181', l: { en: 'Women', hi: 'महिला' }, c: '#8b5cf6' },
            ].map(h => (
              <a key={h.n} href={`tel:${h.n}`}
                className="glass rounded-xl p-3 text-center hover:bg-white/5 transition-all hover:scale-105">
                <div className="font-display font-black text-xl" style={{ color: h.c }}>{h.n}</div>
                <div className="text-xs text-[var(--text-muted)]">{h.l[lang]}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
