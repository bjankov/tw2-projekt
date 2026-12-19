import type { Id } from './api'
import type { Device } from './device'

export interface Client {
  id: Id
  name: string
  email: string
  phone: string
}

export interface ClientDetail {
  client: Client
  devices: Device[]
}
