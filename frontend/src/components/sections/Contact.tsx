import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader, Copy, Check, Mail } from 'lucide-react'
import SectionTitle from '@/components/ui/SectionTitle'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { submitContact } from '@/lib/api'
import { fadeSlideUp, staggerContainer } from '@/lib/motion'
import type { ContactRequest } from '@/types'
import axios from 'axios'

type Status = 'idle' | 'loading' | 'success' | 'error'
const INITIAL: ContactRequest = { name: '', email: '', subject: '', message: '' }
const CONTACT_EMAIL = '[YOUR_EMAIL]'

const SOCIAL_LINKS = [
  { icon: <GithubIcon size={18} />, href: 'https://github.com/[GITHUB_USERNAME]', label: 'GitHub', text: 'GitHub' },
  { icon: <LinkedinIcon size={18} />, href: 'https://linkedin.com/in/[LINKEDIN_USERNAME]', label: 'LinkedIn', text: 'LinkedIn' },
  { icon: <Mail size={18} />, href: `mailto:${CONTACT_EMAIL}`, label: 'Email', text: CONTACT_EMAIL },
]

export default function Contact() {
  const [form, setForm] = useState<ContactRequest>(INITIAL)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)

  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    setFieldErrors({})
    try {
      await submitContact(form)
      setStatus('success')
      setForm(INITIAL)
    } catch (err) {
      setStatus('error')
      if (axios.isAxiosError(err) && err.response) {
        const data = err.response.data
        if (Array.isArray(data?.detail)) {
          const errs: Record<string, string> = {}
          for (const d of data.detail) {
            const field = d.loc?.[d.loc.length - 1] ?? 'form'
            errs[field] = d.msg
          }
          setFieldErrors(errs)
          setErrorMsg('Please fix the errors above.')
        } else {
          setErrorMsg(data?.detail ?? 'Something went wrong. Please try again.')
        }
      } else {
        setErrorMsg('Could not reach the server. Is the backend running?')
      }
    }
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(CONTACT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const inputClass = (field: string) =>
    `w-full bg-[var(--bg-3)] border rounded-xl px-4 py-3 text-[var(--fg)]
     placeholder:text-[var(--fg-muted)]/50 outline-none transition-all duration-200
     focus:ring-2 focus:ring-[var(--node)]/50 focus:border-[var(--node)]/50 font-sans text-sm
     ${fieldErrors[field] ? 'border-red-500' : 'border-[var(--border)] hover:border-[var(--node)]/30'}`

  return (
    <section id="contact" className="relative z-10 section-padding bg-[var(--bg-2)]/30">
      <div className="section-container">
        <SectionTitle
          label="// contact"
          title="Let's connect"
          subtitle="Have a project, question, or just want to say hi? I'd love to hear from you."
          center
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Left: Contact info */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="lg:col-span-2 space-y-6"
          >
            <motion.div variants={fadeSlideUp}>
              <h3 className="font-display text-xl font-bold text-[var(--fg)] mb-3">
                Get in touch
              </h3>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                Whether it's about a project, an internship, or just a conversation about
                computer vision and AR — my inbox is open.
              </p>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeSlideUp} className="space-y-3">
              {SOCIAL_LINKS.map(({ icon, href, label, text }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)]
                             text-[var(--fg-muted)] hover:border-[var(--node)]/50 hover:text-[var(--node)]
                             hover:bg-[var(--node)]/5 transition-all duration-200 group"
                >
                  <span className="text-[var(--node)]">{icon}</span>
                  <span className="font-mono text-sm flex-1">{text}</span>
                </a>
              ))}
            </motion.div>

            {/* Copy email */}
            <motion.div variants={fadeSlideUp}>
              <button
                onClick={copyEmail}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl
                           border border-[var(--border)] font-mono text-sm text-[var(--fg-muted)]
                           hover:border-[var(--node)]/50 hover:text-[var(--node)] hover:bg-[var(--node)]/5
                           transition-all duration-200"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-emerald-400" />
                    <span className="text-emerald-400">Email copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    Copy email address
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center gap-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className="w-16 h-16 rounded-2xl bg-[var(--node)]/10 flex items-center justify-center text-[var(--node)]"
                >
                  <CheckCircle size={32} />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-[var(--fg)]">Message sent!</h3>
                <p className="text-[var(--fg-muted)] text-sm max-w-xs">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button onClick={() => setStatus('idle')} className="mt-2 btn-ghost text-sm">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                onSubmit={handleSubmit}
                noValidate
                className="glass rounded-2xl p-6 md:p-8 space-y-4"
                aria-label="Contact form"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div variants={fadeSlideUp}>
                    <label htmlFor="name" className="block font-mono text-xs text-[var(--fg-muted)] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="name" name="name" type="text" autoComplete="name" required
                      value={form.name} onChange={handleChange} placeholder="Your name"
                      className={inputClass('name')}
                    />
                    {fieldErrors.name && <p className="text-red-400 text-xs mt-1">{fieldErrors.name}</p>}
                  </motion.div>

                  <motion.div variants={fadeSlideUp}>
                    <label htmlFor="email" className="block font-mono text-xs text-[var(--fg-muted)] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="email" name="email" type="email" autoComplete="email" required
                      value={form.email} onChange={handleChange} placeholder="you@example.com"
                      className={inputClass('email')}
                    />
                    {fieldErrors.email && <p className="text-red-400 text-xs mt-1">{fieldErrors.email}</p>}
                  </motion.div>
                </div>

                <motion.div variants={fadeSlideUp}>
                  <label htmlFor="subject" className="block font-mono text-xs text-[var(--fg-muted)] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="subject" name="subject" type="text" required
                    value={form.subject} onChange={handleChange} placeholder="What's this about?"
                    className={inputClass('subject')}
                  />
                  {fieldErrors.subject && <p className="text-red-400 text-xs mt-1">{fieldErrors.subject}</p>}
                </motion.div>

                <motion.div variants={fadeSlideUp}>
                  <label htmlFor="message" className="block font-mono text-xs text-[var(--fg-muted)] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message" name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project or question..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {fieldErrors.message && <p className="text-red-400 text-xs mt-1">{fieldErrors.message}</p>}
                </motion.div>

                {errorMsg && status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-2.5 text-red-400 bg-red-500/10 border border-red-500/20
                               rounded-xl p-3.5 text-sm"
                    role="alert"
                  >
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    {errorMsg}
                  </motion.div>
                )}

                <motion.div variants={fadeSlideUp}>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-busy={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <><Loader size={15} className="animate-spin" /> Sending…</>
                    ) : (
                      <><Send size={15} /> Send Message</>
                    )}
                  </button>
                </motion.div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
