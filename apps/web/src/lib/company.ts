/**
 * Single source of truth for IntelCore's public contact details.
 *
 * Every page (Contact, Footer, About, Support buttons) reads from here so the
 * information can never drift between screens.
 */

export const COMPANY = {
  name: 'IntelCore',
  legalName: 'IntelCore Enterprise Intelligence',
  domain: 'intelcorehub.sbs',

  /** Primary contact inbox — contact forms are delivered here. */
  email: 'contact@intelcorehub.sbs',

  /** General enquiries line. */
  phone: '+2347010744142',

  /** WhatsApp Business line used by the support button. */
  whatsapp: '+2349052933182',

  address: {
    line1: 'Opposite H22B, Ademola Adedeji Street',
    line2: 'Lekki County Homes, Lekki',
    city: 'Lagos',
    country: 'Nigeria',
    /** Single-line form used in map queries and tooltips. */
    full:
      'Opposite H22B, Ademola Adedeji Street, Lekki County Homes, Lekki, Lagos, Nigeria',
  },

  hours: {
    label: 'Mon–Fri: 9am–6pm WAT',
    detail: 'Sat–Sun: Closed',
  },
} as const

/* -------------------------------------------------------------------------- */
/* Derived links                                                              */
/* -------------------------------------------------------------------------- */

const encode = (value: string) => encodeURIComponent(value)

/** `mailto:` link, optionally pre-filled with a subject and body. */
export function mailto(subject?: string, body?: string): string {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString()
  return `mailto:${COMPANY.email}${query ? `?${query}` : ''}`
}

/** Direct WhatsApp Business chat (no phone prompt on mobile). */
export function whatsappLink(message?: string): string {
  const digits = COMPANY.whatsapp.replace(/[^0-9]/g, '')
  const query = message ? `?text=${encode(message)}` : ''
  return `https://wa.me/${digits}${query}`
}

/** `tel:` link for the enquiries line. */
export const telLink = `tel:${COMPANY.phone.replace(/[^0-9+]/g, '')}`

/** Google Maps directions to the office. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encode(
  COMPANY.address.full,
)}`

/** Google Maps search page for the office. */
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encode(
  COMPANY.address.full,
)}`

/**
 * Keyless live Google Maps embed.
 *
 * `output=embed` renders the interactive map inside an iframe without an API
 * key, so the location box always loads (no billing account, no key exposure).
 */
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encode(
  COMPANY.address.full,
)}&z=16&output=embed`
