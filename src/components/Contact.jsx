import { useState } from 'react'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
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
    onNotify('Email copied to clipboard.')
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
      const senderName = form.name.trim()
      const senderEmail = form.email.trim()
      const senderMessage = form.message.trim()
      setForm({ name: '', email: '', message: '' })
      onNotify(`Thanks ${senderName}. Opening your mail client to send.`)
      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`)
      const body = encodeURIComponent(
        `Hi Sai Teja,\n\n${senderMessage}\n\nBest regards,\n${senderName} (${senderEmail})`
      )
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }, 350)
  }

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-up max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
            05. Contact
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            Looking for Java Full Stack Developer and Software Development Engineer roles.
            Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="reveal-up surface-card rounded-xl glass-panel p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-white hover:text-sky-400 transition-colors truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-sky-400/60 hover:text-sky-400 transition-colors"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-sky-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="reveal-up surface-card rounded-xl glass-panel p-5 flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-400">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Location
                </div>
                <div className="text-sm font-medium text-white">{profile.location}</div>
              </div>
            </div>

            <div className="reveal-up grid grid-cols-2 gap-3 pt-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-xl glass-panel px-4 py-3 text-sm font-medium text-slate-200 hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2 rounded-xl glass-panel px-4 py-3 text-sm font-medium text-slate-200 hover:text-sky-400"
              >
                <Github className="h-4 w-4 text-sky-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="reveal-up lg:col-span-7 surface-card rounded-xl glass-panel p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-colors"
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
                  placeholder="Write a short note about the role or project..."
                  className="w-full rounded-lg border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-slate-500">
                  Opens your default email client.
                </p>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300 transition-colors disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? 'Opening...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
