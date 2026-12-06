import { ArrowUpRight, Mail } from 'lucide-react'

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
          <a className="contact-email" href="mailto:angelikapawlukfizjo@gmail.com">
            <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
            angelikapawlukfizjo@gmail.com
          </a>
        </div>
        <a
          className="button button-primary"
          href="mailto:angelikapawlukfizjo@gmail.com?subject=Um%C3%B3wienie%20wizyty"
          data-reveal
        >
          Napisz wiadomość <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Contact
