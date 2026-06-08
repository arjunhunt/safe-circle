'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Shield, Plus, Trash2, Phone, User, Heart, Check } from 'lucide-react'

type Contact = { id: string; name: string; phone: string; relationship: string }

const relationships = ['Parent', 'Sibling', 'Partner', 'Friend', 'Colleague', 'Other']

export default function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Maa', phone: '+91 98765 43210', relationship: 'Parent' },
    { id: '2', name: 'Rahul Bhai', phone: '+91 87654 32109', relationship: 'Sibling' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', relationship: 'Parent' })
  const [saved, setSaved] = useState<string | null>(null)

  const addContact = () => {
    if (!form.name || !form.phone) return
    const newC: Contact = { id: Date.now().toString(), ...form }
    setContacts(p => [...p, newC])
    setForm({ name: '', phone: '', relationship: 'Parent' })
    setShowForm(false)
    setSaved(newC.id)
    setTimeout(() => setSaved(null), 2000)
  }

  const removeContact = (id: string) => setContacts(p => p.filter(c => c.id !== id))

  return (
    <main className="min-h-screen noise grid-bg">
      <nav className="glass border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <Link href="/" className="text-[var(--text-muted)] hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <Shield size={18} className="text-jade" />
        <span className="font-display font-bold">Trusted Contacts</span>
        <span className="ml-auto text-xs font-mono text-[var(--text-muted)] border border-white/10 rounded-full px-3 py-1">
          {contacts.length} contact{contacts.length !== 1 ? 's' : ''}
        </span>
      </nav>

      <div className="max-w-xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-black text-gradient mb-2">Your Safety Network</h1>
          <p className="text-[var(--text-muted)] text-sm">These people will get an SMS with your location when you trigger SOS.</p>
        </div>

        {/* Contact list */}
        <div className="space-y-3 mb-6">
          {contacts.length === 0 && (
            <div className="glass rounded-2xl p-10 text-center">
              <Heart size={32} className="text-crimson mx-auto mb-3 opacity-40" />
              <p className="text-[var(--text-muted)]">No contacts yet. Add someone you trust.</p>
            </div>
          )}
          {contacts.map(c => (
            <div key={c.id} className={`glass rounded-2xl p-4 flex items-center gap-4 transition-all ${saved === c.id ? 'border-jade/50 bg-jade/5' : ''}`}>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                <User size={18} className="text-[var(--text-muted)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{c.name}</div>
                <div className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                  <Phone size={11} />
                  {c.phone}
                  <span className="text-white/20">·</span>
                  {c.relationship}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {saved === c.id && <Check size={16} className="text-jade" />}
                <a href={`tel:${c.phone}`} className="p-2 rounded-lg hover:bg-jade/10 transition-colors">
                  <Phone size={16} className="text-jade" />
                </a>
                <button onClick={() => removeContact(c.id)} className="p-2 rounded-lg hover:bg-crimson/10 transition-colors">
                  <Trash2 size={16} className="text-crimson" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add form */}
        {showForm ? (
          <div className="glass rounded-2xl p-6 space-y-4">
            <h3 className="font-display font-bold text-lg">Add Contact</h3>
            <div>
              <label className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-wider block mb-2">Name</label>
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-jade/50 transition-colors"
                placeholder="Contact name"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-wider block mb-2">Phone (with country code)</label>
              <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-jade/50 transition-colors font-mono"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-wider block mb-2">Relationship</label>
              <div className="flex flex-wrap gap-2">
                {relationships.map(r => (
                  <button key={r}
                    onClick={() => setForm(p => ({ ...p, relationship: r }))}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${form.relationship === r ? 'bg-jade text-black font-semibold' : 'glass hover:bg-white/5 text-[var(--text-muted)]'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={addContact} className="flex-1 bg-jade hover:bg-emerald-600 text-black font-semibold py-3 rounded-xl transition-colors">
                Save Contact
              </button>
              <button onClick={() => setShowForm(false)} className="glass px-5 py-3 rounded-xl hover:bg-white/5 transition-colors text-[var(--text-muted)]">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowForm(true)}
            className="w-full glass rounded-2xl p-4 flex items-center justify-center gap-3 hover:bg-white/5 transition-colors text-[var(--text-muted)] hover:text-white border-dashed border-white/10 border">
            <Plus size={18} />
            <span className="font-medium">Add Trusted Contact</span>
          </button>
        )}

        <div className="mt-8 glass rounded-2xl p-4">
          <p className="text-xs text-[var(--text-muted)] font-mono uppercase tracking-wider mb-2">Note</p>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            To send real SMS alerts, connect Twilio by adding your credentials to <code className="text-jade text-xs">.env.local</code>. See the README for setup.
          </p>
        </div>
      </div>
    </main>
  )
}
