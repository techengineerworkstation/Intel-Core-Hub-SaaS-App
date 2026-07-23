import { useState, useEffect, useRef } from 'react'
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
} from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { ChatWidgets } from '../components/ChatWidgets'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''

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
  { icon: EnvelopeIcon, title: 'Email Us', value: 'hello@intelcorehub.sbs', subtitle: 'We respond within 24 hours' },
  { icon: PhoneIcon, title: 'Call Us', value: '+1 (555) 123-4567', subtitle: 'Mon-Fri, 9am-6pm EST' },
  { icon: MapPinIcon, title: 'Visit Us', value: '123 Business Ave, Tech City, TC 12345', subtitle: 'Headquarters' },
  { icon: ClockIcon, title: 'Business Hours', value: 'Mon-Fri: 9am-6pm EST', subtitle: 'Sat-Sun: Closed' },
]

const faqs = [
  { q: 'How quickly do you respond to inquiries?', a: 'We typically respond to all inquiries within 24 hours during business days. Urgent support requests are prioritized.' },
  { q: 'Can I schedule a demo?', a: 'Absolutely! Select "Sales & Pricing" as the subject and mention you\'d like a demo. Our team will reach out to schedule a personalized walkthrough.' },
  { q: 'Do you offer on-premise deployment?', a: 'Yes, our Enterprise plan includes on-premise deployment options. Contact our sales team for requirements and pricing.' },
  { q: 'What\'s your SLA for enterprise customers?', a: 'Enterprise customers receive 99.9% uptime SLA with 24/7 dedicated support, 1-hour response time for critical issues, and quarterly business reviews.' },
  { q: 'Can I visit your office?', a: 'We welcome visitors by appointment only. Please schedule a visit through the contact form selecting "Sales & Pricing" as the subject.' },
  { q: 'How do I report a security vulnerability?', a: 'Please email security@intelcorehub.sbs with details. We have a responsible disclosure program and respond within 48 hours.' },
]

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: 'general',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState<string | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapLoaded || !GOOGLE_MAPS_API_KEY) {
      if (!GOOGLE_MAPS_API_KEY) {
        setMapError('Google Maps API key not configured')
      }
      return
    }

    const initMap = () => {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=initContactMap`
      script.async = true
      script.defer = true
      document.head.appendChild(script)

      // @ts-ignore
      window.initContactMap = () => {
        if (!mapRef.current) return

        const intelcoreLocation = { lat: 40.7128, lng: -74.0060 }

        const map = new google.maps.Map(mapRef.current, {
          center: intelcoreLocation,
          zoom: 15,
          styles: [
            { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
            { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
            { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
            { elementType: 'labels.text.stroke', stylers: [{ color: '#f5f5f5' }] },
            { featureType: 'administrative.land_parcel', elementType: 'labels.text.fill', stylers: [{ color: '#bdbdbd' }] },
            { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
            { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
            { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
            { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
            { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
            { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
            { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dadada' }] },
            { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
            { featureType: 'road.local', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
            { featureType: 'transit.line', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
            { featureType: 'transit.station', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
            { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9c9c9' }] },
            { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
          ],
          disableDefaultUI: true,
          zoomControl: true,
        })

        new google.maps.Marker({
          position: intelcoreLocation,
          map,
          title: 'IntelCore Headquarters',
          icon: {
            url: '/intelcore-logo.svg',
            scaledSize: new google.maps.Size(40, 40),
          },
        })

        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 10px; max-width: 200px;">
              <h3 style="font-weight: bold; color: #0c90e9; margin: 0 0 5px;">IntelCore HQ</h3>
              <p style="margin: 0; color: #666; font-size: 14px;">123 Business Ave, Tech City, TC 12345</p>
              <p style="margin: 5px 0 0; color: #0c90e9; font-size: 14px;">Get Directions</p>
            </div>
          `,
        })

        google.maps.event.addListener(map, 'click', () => infoWindow.close())
        setMapLoaded(true)
      }
    }

    initMap()
  }, [mapLoaded])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', phone: '', subject: 'general', message: '' })
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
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
                <Card className="h-full hover:shadow-metallic-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-metallic-900">{info.title}</h3>
                      <p className="text-metallic-600 mt-1">{info.value}</p>
                      <p className="text-sm text-metallic-500 mt-1">{info.subtitle}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="h-full">
                <h2 className="text-2xl font-bold text-metallic-900 mb-6">Send Us a Message</h2>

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
                  <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-xl text-error-700">
                    <p>Something went wrong. Please try again or email us directly at hello@intelcorehub.sbs</p>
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
                      required
                    />
                    <Input
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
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
                    />
                    <Input
                      label="Phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-metallic-700 mb-2">Subject</label>
                    <select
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
                    <label className="block text-sm font-medium text-metallic-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="input min-h-[120px] resize-y"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" isLoading={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </form>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="h-full overflow-hidden p-0">
                <div className="h-96 relative">
                  <div
                    ref={mapRef}
                    className="w-full h-full"
                    style={{ minHeight: '400px' }}
                  >
                    {!mapLoaded && !mapError && (
                      <div className="w-full h-full flex items-center justify-center bg-metallic-50">
                        <div className="text-center">
                          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                          <p className="text-metallic-600">Loading map...</p>
                        </div>
                      </div>
                    )}
                    {mapError && (
                      <div className="w-full h-full flex items-center justify-center bg-metallic-50 p-8">
                        <div className="text-center">
                          <MapPinIcon className="w-12 h-12 text-error-500 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-metallic-900 mb-2">Map Unavailable</h3>
                          <p className="text-metallic-600 mb-4">{mapError}</p>
                          <div className="space-y-2 text-sm text-metallic-500">
                            <p>📍 123 Business Ave, Tech City, TC 12345</p>
                            <p>📞 +1 (555) 123-4567</p>
                            <p>✉️ hello@intelcorehub.sbs</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 lg:left-4 lg:right-auto lg:w-72">
                    <Card className="shadow-xl shadow-metallic-lg">
                      <div className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                            <MapPinIcon className="w-5 h-5 text-primary-600" />
                          </div>
                          <h3 className="font-semibold text-metallic-900">IntelCore Headquarters</h3>
                        </div>
                        <div className="space-y-2 text-sm text-metallic-600">
                          <p>123 Business Ave</p>
                          <p>Tech City, TC 12345</p>
                          <p>United States</p>
                        </div>
                        <div className="flex gap-2 mt-4 pt-4 border-t border-metallic-100">
                          <Button variant="secondary" size="sm" className="flex-1" onClick={() => window.open('https://maps.google.com/?q=123+Business+Ave+Tech+City+TC+12345', '_blank')}>
                            <MapPinIcon className="w-4 h-4 mr-1" />
                            Get Directions
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1" onClick={() => window.open('mailto:hello@intelcorehub.sbs')}>
                            <EnvelopeIcon className="w-4 h-4 mr-1" />
                            Email Us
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
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Card className="hover:shadow-metallic-lg transition-shadow">
                    <div className="p-6">
                      <h3 className="font-semibold text-metallic-900 mb-2">{faq.q}</h3>
                      <p className="text-metallic-600">{faq.a}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        <ChatWidgets />
      </motion.div>
    </div>
  )
}

export default Contact
