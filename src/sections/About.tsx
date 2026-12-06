import { HeartHandshake, Sparkles } from 'lucide-react'

function About() {
  return (
    <section className="section about-section" id="o-mnie">
      <div className="section-shell about-grid">
        <div className="about-image-wrap" data-reveal>
          <img
            className="about-image"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1100&q=85"
            alt="Fizjoterapeutka podczas rozmowy z pacjentką w gabinecie"
            loading="lazy"
          />
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">Poznajmy się</p>
          <h2 className="section-title">Cześć, jestem Angelika.</h2>
          <p className="about-description">
            Jestem fizjoterapeutką i zależy mi na tym, by każda osoba czuła się
            wysłuchana oraz zaopiekowana. Współpracę zaczynam od poznania Twoich
            potrzeb — bez pośpiechu i z uważnością na Twój komfort.
          </p>
          <div className="about-values">
            <div className="about-value">
              <HeartHandshake size={20} strokeWidth={1.6} aria-hidden="true" />
              <span><strong>Indywidualnie</strong>Plan dopasowany do Ciebie.</span>
            </div>
            <div className="about-value">
              <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
              <span><strong>Uważnie</strong>W Twoim tempie i z troską.</span>
            </div>
          </div>
          <p className="placeholder-note">
            Biogram, wykształcenie i kwalifikacje zawodowe — do uzupełnienia przez Angelikę.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
