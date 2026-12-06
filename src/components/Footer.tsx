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
          <div>
            <a className="brand" href="#poczatek">
              <span className="brand-mark" aria-hidden="true">AP</span>
              <span className="brand-name">Fizjoterapia<br />Angelika Pawluk</span>
            </a>
            <a className="footer-contact" href="mailto:angelikapawlukfizjo@gmail.com">
              angelikapawlukfizjo@gmail.com
            </a>
          </div>
          <nav className="footer-links" aria-label="Nawigacja w stopce">
            {footerNavigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {copyrightYear} Fizjoterapia Angelika Pawluk</span>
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
