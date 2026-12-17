import type { Client } from '../types/client'
import { request } from './http'

export const clientService = {
  all: () => request<Client[]>('/clients', { params: new URLSearchParams({ _sort: 'name' }) }),
}
