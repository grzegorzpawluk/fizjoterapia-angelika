import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'

function Services() {
  return (
    <section className="section services-section" id="uslugi">
      <div className="section-shell services-layout">
        <div className="services-intro" data-reveal>
          <p className="eyebrow">Oferta</p>
          <h2 className="section-title">Przestrzeń dla Twojego ruchu.</h2>
          <p className="section-lead">
            Zakres usług zostanie przedstawiony po uzupełnieniu informacji o ofercie.
            Każdą współpracę poprzedza rozmowa o Twoich potrzebach.
          </p>
        </div>
        <div className="services-list" data-reveal>
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article className="service-item" key={`${service.title}-${index}`}>
                <span className="service-icon" aria-hidden="true">
                  {service.image ? (
                    <img src={service.image} alt="" loading="lazy" />
                  ) : Icon ? (
                    <Icon size={22} strokeWidth={1.5} />
                  ) : (
                    <ArrowUpRight size={21} strokeWidth={1.5} />
                  )}
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <ArrowUpRight className="service-arrow" size={18} strokeWidth={1.5} aria-hidden="true" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
