import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Jak wygląda współpraca', href: '#wspolpraca' },
  { label: 'Kontakt', href: '#kontakt' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 12)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#poczatek" onClick={closeMenu} aria-label="Fizjoterapia Angelika Pawluk — strona główna">
          <img
            className="brand-logo"
            src={`${import.meta.env.BASE_URL}images/logo-angelika.png`}
            alt="mgr Angelika Pawluk — Fizjoterapia"
          />
        </a>
        <nav id="mobile-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Nawigacja główna">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button-primary header-cta" href="mailto:angelikapawlukfizjo@gmail.com?subject=Um%C3%B3wienie%20wizyty">
          Umów wizytę <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

export default Header
