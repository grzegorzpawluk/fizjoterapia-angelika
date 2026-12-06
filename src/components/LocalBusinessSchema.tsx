import { business } from '../data/business'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  '@id': `${business.websiteUrl}#business`,
  name: business.businessName,
  url: business.websiteUrl,
  email: business.email,
  logo: business.logoUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.streetAddress,
    postalCode: business.address.postalCode,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    addressCountry: business.address.countryCode,
  },
}

function LocalBusinessSchema() {
  return (
    <script type="application/ld+json">
      {JSON.stringify(structuredData)}
    </script>
  )
}

export default LocalBusinessSchema
