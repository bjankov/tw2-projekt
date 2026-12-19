import type { Id, Paged } from '../types/api'
import type { Client } from '../types/client'
import type { Device } from '../types/device'
import type { ListQuery } from '../types/list'
import { request } from './http'
import { buildQuery } from '../logic/buildQuery'

export const clientService = {
  all: () => request<Client[]>('/clients', { params: new URLSearchParams({ _sort: 'name' }) }),

  list: (query: ListQuery) => request<Paged<Client>>('/clients', { params: buildQuery(query) }),

  get: (id: Id) => request<Client>(`/clients/${id}`),

  devices: (id: Id) => request<Device[]>(`/clients/${id}/devices`),
}
