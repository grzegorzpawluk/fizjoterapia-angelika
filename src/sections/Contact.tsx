import { ArrowUpRight, Mail } from 'lucide-react'
import { business } from '../data/business'
import BookingLink from '../components/booking/BookingLink'

function Contact() {
  return (
    <section className="contact-section" id="kontakt">
      <div className="section-shell contact-panel">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">Kontakt</p>
          <h2 className="contact-title">Zacznijmy od rozmowy.</h2>
          <p className="contact-description">
            Masz pytania lub chcesz umówić wizytę? Napisz — z przyjemnością
            odpowiem i wspólnie ustalimy, co będzie dla Ciebie najlepsze.
          </p>
          <p className="contact-business-name">{business.businessName}</p>
          <address className="contact-address">
            {business.address.streetAddress}
            <br />
            {business.address.postalCode} {business.address.city}
          </address>
          <a className="contact-email" href={`mailto:${business.email}`}>
            <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
            {business.email}
          </a>
          <a
            className="button button-outline contact-map-link"
            href={business.googleMapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Zobacz lokalizację na mapie <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <BookingLink className="button button-primary contact-booking-link">
          Umów wizytę <ArrowUpRight size={16} aria-hidden="true" />
        </BookingLink>
      </div>
    </section>
  )
}

export default Contact
