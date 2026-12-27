import { useState } from 'react'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import MagneticButton from './MagneticButton'
import { profile } from '../data/portfolio'

export default function Contact({ onNotify }) {
  const [copiedField, setCopiedField] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedField(field)
    onNotify(`${field === 'email' ? 'Email' : 'Phone'} copied to clipboard!`)
    setTimeout(() => setCopiedField(null), 2200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify('Please complete all fields before sending.')
      return
    }
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setForm({ name: '', email: '', message: '' })
      onNotify(`Thanks ${form.name.trim()}! Opening your mail client to finish sending.`)
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`)
      const body = encodeURIComponent(
        `Hi Sai Teja,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()} (${form.email.trim()})`
      )
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }, 550)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
            <span className="h-px w-8 bg-emerald-400/60" />
            <span>05. Connect</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s build something <span className="text-gradient-primary">scalable together</span>.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Actively seeking Java Full Stack Developer &amp; Software Development Engineer opportunities.
            Reach out directly or send a quick note below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <SpotlightCard className="reveal-up rounded-2xl glass-panel p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 border border-sky-400/30 text-sky-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-white hover:text-sky-300 transition-colors truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-sky-400/60 hover:text-sky-300 transition-colors"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </SpotlightCard>

            {/* Phone Card */}
            <SpotlightCard className="reveal-up rounded-2xl glass-panel p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 border border-emerald-400/30 text-emerald-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Phone
                  </div>
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-sm font-medium text-white hover:text-emerald-300 transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'phone')}
                aria-label="Copy phone number"
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </SpotlightCard>

            {/* Location Card */}
            <SpotlightCard className="reveal-up rounded-2xl glass-panel p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 border border-amber-400/30 text-amber-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Based In
                </div>
                <div className="text-sm font-medium text-white">{profile.location}</div>
              </div>
            </SpotlightCard>

            {/* Social Links */}
            <div className="reveal-up grid grid-cols-2 gap-3 pt-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="spotlight-card group flex items-center justify-center gap-2 rounded-2xl glass-panel px-4 py-3.5 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4 text-sky-400 group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="spotlight-card group flex items-center justify-center gap-2 rounded-2xl glass-panel px-4 py-3.5 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Message Form */}
          <SpotlightCard className="reveal-up lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the role, team, or project you'd like to collaborate on..."
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-slate-500">
                  Direct dispatch via mail client · Replies within 24h
                </p>

                <MagneticButton
                  type="submit"
                  disabled={sending}
                  className="btn-sheen inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(14,165,233,0.28)] hover:shadow-[0_16px_40px_rgba(16,185,129,0.38)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? 'Preparing...' : 'Send Message'}</span>
                </MagneticButton>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
