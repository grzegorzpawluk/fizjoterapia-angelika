import { ArrowDown, ArrowUpRight, Leaf } from 'lucide-react'

function Hero() {
  return (
    <section className="hero-section" id="poczatek">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <p className="eyebrow">Fizjoterapia · indywidualne podejście</p>
          <h1 className="hero-title">
            Wróć do ruchu,<br />
            który daje <em>swobodę.</em>
          </h1>
          <p className="hero-description">
            Fizjoterapia dopasowana do Ciebie i Twoich potrzeb. Spokojnie, uważnie,
            w tempie, które pozwala poczuć się pewniej w swoim ciele.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:angelikapawlukfizjo@gmail.com?subject=Um%C3%B3wienie%20wizyty">
              Umów wizytę <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="button button-outline" href="#o-mnie">
              Poznaj mnie <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-image-wrap" data-reveal>
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85"
            alt="Osoba wykonująca ćwiczenie ruchowe na macie"
          />
          <span className="hero-image-frame" aria-hidden="true" />
          <div className="hero-image-note">
            <Leaf size={21} strokeWidth={1.5} aria-hidden="true" />
            <span><strong>Ruch w Twoim rytmie</strong>Uważność na Twoje potrzeby</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
