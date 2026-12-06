import type { LucideIcon } from 'lucide-react'
import { Activity, MoveUpRight } from 'lucide-react'

export type Service = {
  title: string
  description: string
  icon?: LucideIcon
  image?: string
}

export const services: Service[] = [
  {
    title: 'Usługa 01',
    description: 'Miejsce na krótki opis usługi. Uzupełnij po określeniu zakresu oferty.',
    icon: Activity,
  },
  {
    title: 'Usługa 02',
    description: 'Miejsce na krótki opis usługi. Uzupełnij po określeniu zakresu oferty.',
    icon: MoveUpRight,
  },
  {
    title: 'Usługa 03',
    description: 'Miejsce na krótki opis usługi. Uzupełnij po określeniu zakresu oferty.',
    icon: Activity,
  },
]
