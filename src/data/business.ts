export type BusinessAddress = {
  streetAddress: string
  postalCode: string
  city: string
  region: string
  country: string
  countryCode: string
}

export type BusinessConfig = {
  businessName: string
  professionalName: string
  email: string
  address: BusinessAddress
  websiteUrl: string
  logoUrl: string
  googleMapsSearchUrl: string
  booksyBookingUrl: string
  phoneNumber: string | undefined
  openingHours: string[] | undefined
}

const address: BusinessAddress = {
  streetAddress: 'Rydygiera 5',
  postalCode: '50-248',
  city: 'Wrocław',
  region: 'Lower Silesia',
  country: 'Poland',
  countryCode: 'PL',
}

const websiteUrl = 'https://grzegorzpawluk.github.io/fizjoterapia-angelika/'
const mapsSearch = new URL('https://www.google.com/maps/search/')
mapsSearch.searchParams.set('api', '1')
mapsSearch.searchParams.set(
  'query',
  `${address.streetAddress}, ${address.postalCode} ${address.city}, ${address.country}`,
)

export const business: BusinessConfig = {
  businessName: 'Fizjoterapia Angelika Pawluk',
  professionalName: 'mgr Angelika Pawluk',
  email: 'angelikapawlukfizjo@gmail.com',
  address,
  websiteUrl,
  logoUrl: `${websiteUrl}images/logo-angelika.png`,
  googleMapsSearchUrl: mapsSearch.toString(),
  booksyBookingUrl: '',
  phoneNumber: undefined,
  openingHours: undefined,
}

export function getBooksyBookingUrl(): string | undefined {
  const value = business.booksyBookingUrl.trim()
  if (!value) return undefined

  try {
    const url = new URL(value)
    const isBooksyDomain = url.hostname === 'booksy.com' || url.hostname.endsWith('.booksy.com')

    return url.protocol === 'https:' && isBooksyDomain ? url.toString() : undefined
  } catch {
    return undefined
  }
}
