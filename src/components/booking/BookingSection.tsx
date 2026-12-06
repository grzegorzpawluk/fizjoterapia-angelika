import BooksyWidget from './BooksyWidget'

function BookingSection() {
  return (
    <section className="section booking-section" id="rezerwacja">
      <div className="section-shell booking-layout">
        <div className="booking-copy" data-reveal>
          <p className="eyebrow">Booksy Biz</p>
          <h2 className="section-title">Umów wizytę</h2>
          <p className="section-lead">
            Link do rezerwacji Booksy pojawi się tutaj, gdy będzie dostępny.
            Do tego czasu możesz zapytać o termin przez e-mail.
          </p>
        </div>
        <div data-reveal>
          <BooksyWidget />
        </div>
      </div>
    </section>
  )
}

export default BookingSection
