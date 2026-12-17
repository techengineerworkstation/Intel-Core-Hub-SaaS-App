import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ChatBubbleLeftIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Footer } from '../components/layout/Footer'
import {
  COMPANY,
  mailto,
  telLink,
  whatsappLink,
  directionsUrl,
  mapsEmbedUrl,
  mapsSearchUrl,
} from '../lib/company'
import { postEdge, isEdgeConfigured } from '../lib/edgeApi'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const subjects = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'sales', label: 'Sales & Pricing' },
  { value: 'support', label: 'Technical Support' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'careers', label: 'Careers' },
  { value: 'press', label: 'Press & Media' },
  { value: 'other', label: 'Other' },
]

const contactInfoItems = [
  {
    icon: EnvelopeIcon,
    title: 'Email Us',
    value: COMPANY.email,
    subtitle: 'We respond within 24 hours',
    href: mailto(),
  },
  {
    icon: PhoneIcon,
    title: 'Call Us',
    value: COMPANY.phone,
    subtitle: COMPANY.hours.label,
    href: telLink,
  },
  {
    icon: ChatBubbleLeftIcon,
    title: 'WhatsApp Business',
    value: COMPANY.whatsapp,
    subtitle: 'Chat with our team in real time',
    href: whatsappLink('Hi IntelCore, I would like to know more about your platform.'),
  },
  {
    icon: MapPinIcon,
    title: 'Visit Us',
    value: `${COMPANY.address.line2}, ${COMPANY.address.city}`,
    subtitle: COMPANY.address.line1,
    href: mapsSearchUrl,
  },
]

const faqs = [
  { q: 'How quickly do you respond to inquiries?', a: 'We typically respond to all inquiries within 24 hours during business days. Urgent support requests are prioritized.' },
  { q: 'Can I schedule a demo?', a: 'Absolutely! Select "Sales & Pricing" as the subject and mention you\'d like a demo. Our team will reach out to schedule a personalized walkthrough.' },
  { q: 'Do you offer on-premise deployment?', a: 'Yes, our Enterprise plan includes on-premise deployment options. Contact our sales team for requirements and pricing.' },
  { q: 'What\'s your SLA for enterprise customers?', a: 'Enterprise customers receive 99.9% uptime SLA with 24/7 dedicated support, 1-hour response time for critical issues, and quarterly business reviews.' },
  { q: 'Can I visit your office?', a: 'We welcome visitors by appointment only. Please schedule a visit through the contact form selecting "Sales & Pricing" as the subject.' },
  { q: 'How do I report a security vulnerability?', a: `Please email ${COMPANY.email} with the subject "Security" and full details. We run a responsible disclosure program and respond within 48 hours.` },
]

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: 'general',
    message: '',
    // Honeypot — humans never see or fill this field.
    website: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    if (formData.name.trim().length < 2) {
      setSubmitStatus('error')
      setSubmitError('Please enter your name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      setSubmitStatus('error')
      setSubmitError('Please enter a valid email address.')
      return
    }
    if (formData.message.trim().length < 10) {
      setSubmitStatus('error')
      setSubmitError('Please tell us a little more (at least 10 characters).')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setSubmitError('')

    try {
      // Delivered by the edge Worker straight to contact@intelcorehub.sbs.
      await postEdge('/email', formData)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        subject: 'general',
        message: '',
        website: '',
      })
    } catch (err) {
      setSubmitStatus('error')
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : 'Something went wrong. Please try again or email us directly.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="bg-metallic-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={item} className="mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
              <ArrowLeftIcon className="w-5 h-5" />
              Back to Home
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                <GlobeAltIcon className="w-7 h-7 text-primary-600" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-metallic-900">Contact Us</h1>
                <p className="text-metallic-600 mt-2">We'd love to hear from you. Get in touch and we'll respond as soon as possible.</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfoItems.map((info, index) => (
              <motion.div key={info.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <a href={info.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <Card className="h-full hover:shadow-metallic-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-metallic-900">{info.title}</h3>
                        <p className="text-metallic-600 mt-1 break-words">{info.value}</p>
                        <p className="text-sm text-metallic-500 mt-1">{info.subtitle}</p>
                      </div>
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="h-full">
                <h2 className="text-2xl font-bold text-metallic-900 mb-2">Send Us a Message</h2>
                <p className="text-sm text-metallic-500 mb-6">
                  Delivered straight to {COMPANY.email}
                </p>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 bg-success-50 border border-success-200 rounded-xl flex items-center gap-3 text-success-700"
                  >
                    <CheckCircleIcon className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Message Sent Successfully!</p>
                      <p className="text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-xl flex items-start gap-3 text-error-700">
                    <ExclamationTriangleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">We couldn't send that</p>
                      <p className="text-sm">
                        {submitError} You can also email us directly at{' '}
                        <a href={mailto()} className="underline font-medium">
                          {COMPANY.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      autoComplete="name"
                      maxLength={120}
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      autoComplete="email"
                      maxLength={200}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Inc."
                      autoComplete="organization"
                      maxLength={160}
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={COMPANY.phone}
                      autoComplete="tel"
                      maxLength={40}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-metallic-700 mb-2" htmlFor="contact-subject">
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="input"
                      required
                    >
                      {subjects.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-metallic-700 mb-2" htmlFor="contact-message">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      maxLength={5000}
                      placeholder="Tell us how we can help..."
                      className="input min-h-[120px] resize-y"
                      required
                    />
                  </div>

                  {/* Honeypot — hidden from humans, tempting to bots. */}
                  <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <Button type="submit" className="w-full" isLoading={isSubmitting} disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>

                  {!isEdgeConfigured && (
                    <p className="text-xs text-metallic-400 text-center">
                      Messaging is temporarily unavailable — please email us directly.
                    </p>
                  )}
                </form>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="h-full overflow-hidden p-0">
                <div className="h-96 relative bg-metallic-50">
                  {/* Keyless live Google Maps embed — always renders, no API key to leak. */}
                  <iframe
                    title={`IntelCore office — ${COMPANY.address.full}`}
                    src={mapsEmbedUrl}
                    className="w-full h-full border-0"
                    style={{ minHeight: '400px' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    sandbox="allow-scripts allow-same-origin allow-popups"
                  />
                  <div className="absolute bottom-4 left-4 right-4 lg:left-4 lg:right-auto lg:w-80">
                    <Card className="shadow-xl shadow-metallic-lg">
                      <div className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                            <MapPinIcon className="w-5 h-5 text-primary-600" />
                          </div>
                          <h3 className="font-semibold text-metallic-900">IntelCore Headquarters</h3>
                        </div>
                        <div className="space-y-1 text-sm text-metallic-600">
                          <p>{COMPANY.address.line1}</p>
                          <p>{COMPANY.address.line2}</p>
                          <p>{COMPANY.address.city}, {COMPANY.address.country}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-metallic-100">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="flex-1 min-w-[130px]"
                            onClick={() => window.open(directionsUrl, '_blank', 'noopener,noreferrer')}
                          >
                            <MapPinIcon className="w-4 h-4 mr-1" />
                            Directions
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 min-w-[130px]"
                            onClick={() => { window.location.href = mailto() }}
                          >
                            <EnvelopeIcon className="w-4 h-4 mr-1" />
                            Email Us
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="flex-1 min-w-[130px]"
                            onClick={() => { window.location.href = telLink }}
                          >
                            <PhoneIcon className="w-4 h-4 mr-1" />
                            Call Us
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={item} className="mt-16">
            <h2 className="text-2xl font-bold text-metallic-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {faqs.map((faq, index) => (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                  <Card className="h-full hover:shadow-metallic-lg transition-shadow">
                    <div className="p-6">
                      <h3 className="font-semibold text-metallic-900 mb-2">{faq.q}</h3>
                      <p className="text-metallic-600">{faq.a}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-16">
            <Card>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-2">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <ClockIcon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-metallic-900">Business Hours</h3>
                  <p className="text-metallic-600 text-sm mt-1">
                    {COMPANY.hours.label} · {COMPANY.hours.detail}
                  </p>
                </div>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1eb955] transition-colors"
                >
                  <ChatBubbleLeftIcon className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
        <Footer />
      </motion.div>
    </div>
  )
}

export default Contact
