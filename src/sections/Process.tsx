const steps = [
  {
    number: '01',
    title: 'Kontakt i umówienie wizyty',
    description: 'Napisz wiadomość i opowiedz krótko, czego potrzebujesz. Wspólnie ustalimy kolejny krok.',
  },
  {
    number: '02',
    title: 'Konsultacja i ocena potrzeb',
    description: 'Podczas spotkania porozmawiamy o Twoich oczekiwaniach i przyjrzymy się Twojej sytuacji.',
  },
  {
    number: '03',
    title: 'Indywidualnie dobrana terapia',
    description: 'Kolejne działania dobierzemy wspólnie, z uwzględnieniem Twoich możliwości i komfortu.',
  },
]

function Process() {
  return (
    <section className="section process-section" id="wspolpraca">
      <div className="section-shell">
        <div data-reveal>
          <p className="eyebrow">Krok po kroku</p>
          <h2 className="section-title">Jak wygląda współpraca?</h2>
          <p className="section-lead">
            Jasny plan i rozmowa pomagają poczuć się swobodniej już od pierwszego kontaktu.
          </p>
        </div>
        <div className="process-grid">
          {steps.map((step) => (
            <article className="process-step" key={step.number} data-reveal>
              <span className="process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
