import { ArrowUpRight, Github, MapPin, Mail, X } from 'lucide-react'
import { useState } from 'react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'
import SectionIntro from '../ui/SectionIntro'

const field = 'mt-2 block w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

export default function Contact({ topic, onClear }) {
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState(null)

  async function sendInquiry(event) {
    event.preventDefault()
    if (isSending) return

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const honeypot = String(data.get('_honey') || '')

    if (!name || !email || !message || honeypot) return

    setIsSending(true)
    setStatus(null)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          topic: topic || 'General inquiry',
          _subject: `Portfolio inquiry from ${name}`,
          _template: 'table',
          _honey: honeypot,
          _url: 'https://son41.github.io/react_dev_portfolio/',
        }),
      })
      const result = await response.json()
      const delivered = result.success === true || result.success === 'true'

      if (response.ok && delivered) {
        form.reset()
        onClear()
        setStatus({ type: 'success', text: 'Inquiry sent. I’ll get back to you by email.' })
      } else if (/activation/i.test(String(result.message || ''))) {
        setStatus({ type: 'error', text: 'The contact form is awaiting activation. Please email me directly for now.' })
      } else {
        throw new Error('Submission was not accepted')
      }
    } catch {
      setStatus({ type: 'error', text: 'The inquiry could not be sent. Please email me directly instead.' })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 text-white sm:px-6 lg:px-8">
      <SectionIntro icon={Mail} label="Let's Connect" title="Get In Touch" id="contact-title"
        description="Have a project or a role in mind? Tell me what you’re working on and where you could use my help." />
      <div className="grid overflow-hidden rounded-3xl border border-white/15 bg-[#101210] lg:grid-cols-[.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-10 bg-primary p-6 text-[#10200b] sm:p-10 lg:p-12">
          <div>
            <p className="max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Let’s make something useful together.</p>
          </div>
          <div className="space-y-6">
            <a className="flex w-fit items-center gap-2 break-all text-lg font-semibold underline underline-offset-4 sm:text-2xl" href={'mailto:' + PERSONAL_INFO.email}>
              {PERSONAL_INFO.email} <ArrowUpRight className="shrink-0" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
              <span className="flex items-center gap-2"><MapPin size={17} aria-hidden="true" />{PERSONAL_INFO.location}</span>
              {SOCIAL_LINKS.github && <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline">
                <Github size={17} aria-hidden="true" /> GitHub
              </a>}
            </div>
          </div>
        </div>
        <form onSubmit={sendInquiry} className="grid min-w-0 gap-6 p-6 text-sm font-medium sm:p-10 lg:p-12">
          <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="absolute -left-[10000px]" aria-hidden="true" />
          {topic && <button type="button" onClick={onClear} aria-label={'Remove topic ' + topic}
            className="flex w-fit items-center gap-3 rounded-full bg-primary/10 px-4 py-2 text-primary">
            {topic} <X size={16} aria-hidden="true" />
          </button>}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block min-w-0 text-white/85">Name
              <input required name="name" autoComplete="name" placeholder="Your name" className={field} pattern=".*\S.*" />
            </label>
            <label className="block min-w-0 text-white/85">Email
              <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={field} />
            </label>
          </div>
          <label className="block text-white/85">Message
            <textarea required name="message" rows={5} placeholder="What can I help you with?" className={field}
              onInput={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please enter your message.')} />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-black hover:bg-white focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isSending}>
              <Mail size={18} aria-hidden="true" /> {isSending ? 'Sending…' : 'Send inquiry'}
            </button>
            <p className="max-w-[25ch] text-white/65">Your message goes to my inbox.</p>
          </div>
          {status && <p role="status" aria-live="polite" className={status.type === 'success' ? 'text-primary' : 'text-amber-300'}>
            {status.text} {status.type === 'error' && <a className="underline underline-offset-4" href={`mailto:${PERSONAL_INFO.email}`}>Email me</a>}
          </p>}
        </form>
      </div>
    </section>
  )
}
