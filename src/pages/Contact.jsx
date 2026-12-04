import { useState } from 'react'
import {
  ArrowUpRight,
  Code2,
  ContactRound,
  Mail,
  MessageCircle,
  MessageSquareText,
} from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { contactDetails } from '../data/socialLinks.js'

const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT || ''

function isConfiguredFormspreeEndpoint(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' &&
      url.hostname === 'formspree.io' &&
      /^\/f\/[A-Za-z0-9]+\/?$/.test(url.pathname)
  } catch {
    return false
  }
}

function getHttpsUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

const formspreeConfigured = isConfiguredFormspreeEndpoint(formspreeEndpoint)
const whatsappUrl = getHttpsUrl(contactDetails.whatsapp)
const emailUrl = contactDetails.email ? `mailto:${contactDetails.email}` : ''
const contactItems = [
  { label: 'GitHub', value: 'Open profile', href: contactDetails.github, icon: Code2 },
  { label: 'LinkedIn', value: 'Open profile', href: contactDetails.linkedin, icon: ContactRound },
  { label: 'Email', value: contactDetails.email, href: emailUrl, icon: Mail },
].filter(({ href }) => href)

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const honeypot = formData.get('_gotcha')

    if (typeof honeypot === 'string' && honeypot.trim()) {
      setFormStatus({ type: 'error', message: 'Your message could not be submitted. Please try again.' })
      return
    }

    if (!formspreeConfigured) {
      setFormStatus({
        type: 'error',
        message: 'Contact form is not configured. Set VITE_FORMSPREE_ENDPOINT to your Formspree form endpoint.',
      })
      return
    }

    setIsSubmitting(true)
    setFormStatus(null)

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })

      if (!response.ok) {
        setFormStatus({
          type: 'error',
          message: `Formspree could not accept this message (HTTP ${response.status}). Please try again later.`,
        })
        return
      }

      let confirmation
      try {
        confirmation = await response.json()
      } catch {
        confirmation = null
      }

      if (!confirmation || confirmation.ok !== true) {
        setFormStatus({
          type: 'error',
          message: 'The contact service did not confirm delivery. Your message may not have been received; please try again.',
        })
        return
      }

      form.reset()
      setFormStatus({ type: 'success', message: 'Your message was accepted. Thank you for reaching out.' })
    } catch {
      setFormStatus({
        type: 'error',
        message: 'Could not connect to the contact service. Please check your connection and try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page-enter">
      <section className="page-container interior-page contact-page">
        <PageHeading
          eyebrow="GET IN TOUCH"
          title={<>Let&apos;s work <span className="gradient-text">together.</span></>}
          description="Have a project in mind or want to talk about applied AI? Use the verified profile link or send a message if the contact form is configured."
        />
        <div className="contact-layout">
          <Reveal className="contact-aside">
            <span className="contact-icon"><MessageSquareText size={22} aria-hidden="true" /></span>
            <h2>Have something <span className="gradient-text">in mind?</span></h2>
            <p>I&apos;m interested in AI/ML engineering, computer vision, and useful software. GitHub is the verified direct profile currently available.</p>
            <div className="contact-shortcuts" aria-label="Direct contact">
              {whatsappUrl && (
                <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={15} aria-hidden="true" /> Chat on WhatsApp
                </a>
              )}
              {emailUrl && (
                <a className="button button-quiet" href={emailUrl}>
                  <Mail size={15} aria-hidden="true" /> Email me
                </a>
              )}
            </div>
            <div className="contact-detail-list">
              {contactItems.map(({ label, value, href, icon: Icon }) => (
                <div className="contact-detail" key={label}>
                  <span className="contact-detail-icon"><Icon size={17} aria-hidden="true" /></span>
                  <span className="contact-detail-text">
                    <span>{label}</span>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                      >
                        {value} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : <strong>{value}</strong>}
                  </span>
                </div>
              ))}
            </div>
            {!contactDetails.email && !contactDetails.linkedin && (
              <p className="contact-edit-note">Email and LinkedIn details were not included in the supplied materials.</p>
            )}
            {contactDetails.github && (
              <a className="button button-quiet contact-github" href={contactDetails.github} target="_blank" rel="noopener noreferrer">
                Open GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </Reveal>
          <Reveal className="contact-form-wrap" delay={100}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span className="eyebrow"><span className="eyebrow-mark" /> SEND A MESSAGE</span>
                <h2>Tell me about it.</h2>
              </div>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input type="text" name="name" autoComplete="name" placeholder="Name" required maxLength={120} />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    maxLength={254}
                  />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input type="text" name="subject" placeholder="What would you like to discuss?" required maxLength={180} />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="A little context goes a long way..." required maxLength={5000} />
              </label>
              <label className="honeypot" aria-hidden="true">
                <span>Leave this field empty</span>
                <input name="_gotcha" tabIndex={-1} autoComplete="off" />
              </label>
              <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'}
                {!isSubmitting && <ArrowUpRight size={16} aria-hidden="true" />}
              </button>
              <p className="form-privacy-note">
                {formspreeEndpoint
                  ? formspreeConfigured
                    ? 'Your message is sent securely through Formspree.'
                    : 'The configured Formspree endpoint is invalid. Your details will not be sent.'
                  : 'Formspree is not configured yet. Your details will not be sent.'}
              </p>
              {formStatus && (
                <p className={`form-status form-status-${formStatus.type}`} role={formStatus.type === 'error' ? 'alert' : 'status'}>
                  {formStatus.message}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default Contact
