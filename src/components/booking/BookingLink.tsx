import type { ReactNode } from 'react'
import { getBooksyBookingUrl } from '../../data/business'

type BookingLinkProps = {
  className: string
  children: ReactNode
}

function BookingLink({ className, children }: BookingLinkProps) {
  const booksyUrl = getBooksyBookingUrl()

  return (
    <a
      className={className}
      href={booksyUrl ?? '#rezerwacja'}
      target={booksyUrl ? '_blank' : undefined}
      rel={booksyUrl ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

export default BookingLink
