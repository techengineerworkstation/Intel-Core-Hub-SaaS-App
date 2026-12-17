import { Link } from 'react-router-dom'
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ChatBubbleLeftIcon } from '@heroicons/react/24/outline'
import { COMPANY, mapsSearchUrl, telLink, mailto, whatsappLink } from '../../lib/company'

const INTEL_CORE_ADDRESS = COMPANY.address.full
const GOOGLE_MAPS_URL = mapsSearchUrl

const productLinks = [
  { label: 'Features', to: '/#features' },
  { label: 'Services', to: '/#services' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'API Docs', to: '/api-docs' },
  { label: 'Integrations', to: '/integrations' },
]

const companyLinks = [
  { label: 'About IntelCore', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Careers', to: '/careers' },
  { label: 'Blog', to: '/blog' },
  { label: 'Press', to: '/press' },
]

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-conditions' },
  { label: 'Cookie Policy', to: '/cookie-policy' },
  { label: 'Security', to: '/security' },
]

const socialLinks = [
  { label: 'Twitter', href: 'https://twitter.com/intelcorehub' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/intelcorehub' },
  { label: 'GitHub', href: 'https://github.com/techengineerworkstation' },
]

export const Footer = () => {
  return (
    <>
      <footer className="bg-metallic-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img src="/intelcore-logo.svg" alt="IntelCore" className="w-10 h-10" />
                <span className="font-bold text-xl">IntelCore</span>
              </div>
              <p className="text-metallic-400 text-sm mb-6 max-w-sm">
                Enterprise Intelligence Hub — AI Assistance Engine Driven solutions for modern businesses.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 text-sm">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-metallic-400 hover:text-white transition-colors group"
                >
                  <MapPinIcon className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-primary-400" />
                  <span className="group-hover:underline">{INTEL_CORE_ADDRESS}</span>
                </a>
                <a href={telLink} className="flex items-center gap-2 text-metallic-400 hover:text-white transition-colors group">
                  <PhoneIcon className="w-4 h-4 flex-shrink-0 group-hover:text-primary-400" />
                  <span>{COMPANY.phone}</span>
                </a>
                <a href={mailto()} className="flex items-center gap-2 text-metallic-400 hover:text-white transition-colors group">
                  <EnvelopeIcon className="w-4 h-4 flex-shrink-0 group-hover:text-primary-400" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={whatsappLink('Hi IntelCore, I would like to know more about your platform.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-metallic-400 hover:text-white transition-colors group"
                >
                  <ChatBubbleLeftIcon className="w-4 h-4 flex-shrink-0 group-hover:text-primary-400" />
                  <span>{COMPANY.whatsapp} (WhatsApp)</span>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                {productLinks.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                {companyLinks.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                {legalLinks.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-metallic-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-metallic-400 text-sm">&copy; {new Date().getFullYear()} IntelCore. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metallic-400 hover:text-white transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
