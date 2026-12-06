import { business } from '../data/business'

const footerNavigation = [
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Współpraca', href: '#wspolpraca' },
  { label: 'Kontakt', href: '#kontakt' },
]

const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand" href="#poczatek">
              <img
                className="footer-logo"
                src={`${import.meta.env.BASE_URL}images/logo-angelika.png`}
                alt={`${business.professionalName} — Fizjoterapia`}
              />
            </a>
            <a className="footer-contact" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </div>
          <nav className="footer-links" aria-label="Nawigacja w stopce">
            {footerNavigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {copyrightYear} {business.businessName}</span>
          <a className="footer-privacy" href="#polityka-prywatnosci">
            Polityka prywatności
          </a>
        </div>
        <p id="polityka-prywatnosci" className="privacy-placeholder">
          Treść polityki prywatności do uzupełnienia przed publikacją.
        </p>
      </div>
    </footer>
  )
}

export default Footer
