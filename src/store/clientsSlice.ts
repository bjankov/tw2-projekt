import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Id, Paged, Remote, RequestError } from '../types/api'
import type { Client, ClientDetail } from '../types/client'
import type { ListQuery } from '../types/list'
import type { RootState } from './index'
import { clientService } from '../services/clientService'
import { toRequestError } from '../logic/errors'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from '../logic/remote'

interface ClientsState {
  options: Remote<Client[]>
  list: Remote<Paged<Client>>
  detail: Remote<ClientDetail>
}

const initialState: ClientsState = {
  options: initialRemote(),
  list: initialRemote(),
  detail: initialRemote(),
}

export const fetchClientOptions = createAsyncThunk<Client[], void, { rejectValue: RequestError }>(
  'clients/fetchOptions',
  async (_, { rejectWithValue }) => {
    try {
      return await clientService.all()
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

export const fetchClients = createAsyncThunk<Paged<Client>, ListQuery, { rejectValue: RequestError }>(
  'clients/fetchList',
  async (query, { rejectWithValue }) => {
    try {
      return await clientService.list(query)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

export const fetchClient = createAsyncThunk<ClientDetail, Id, { rejectValue: RequestError }>(
  'clients/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      const [client, devices] = await Promise.all([clientService.get(id), clientService.devices(id)])
      return { client, devices }
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

const clientsSlice = createSlice({
  name: 'clients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientOptions.pending, (state, { meta }) => ({
        ...state,
        options: remotePending(state.options, meta.requestId),
      }))
      .addCase(fetchClientOptions.fulfilled, (state, { meta, payload }) => ({
        ...state,
        options: remoteFulfilled(state.options, meta.requestId, payload),
      }))
      .addCase(fetchClientOptions.rejected, (state, { meta, payload, error }) => ({
        ...state,
        options: remoteRejected(state.options, meta.requestId, payload ?? toRequestError(error)),
      }))
      .addCase(fetchClients.pending, (state, { meta }) => ({
        ...state,
        list: remotePending(state.list, meta.requestId),
      }))
      .addCase(fetchClients.fulfilled, (state, { meta, payload }) => ({
        ...state,
        list: remoteFulfilled(state.list, meta.requestId, payload),
      }))
      .addCase(fetchClients.rejected, (state, { meta, payload, error }) => ({
        ...state,
        list: remoteRejected(state.list, meta.requestId, payload ?? toRequestError(error)),
      }))
      .addCase(fetchClient.pending, (state, { meta }) => ({
        ...state,
        detail: remotePending(state.detail, meta.requestId, String(meta.arg)),
      }))
      .addCase(fetchClient.fulfilled, (state, { meta, payload }) => ({
        ...state,
        detail: remoteFulfilled(state.detail, meta.requestId, payload),
      }))
      .addCase(fetchClient.rejected, (state, { meta, payload, error }) => ({
        ...state,
        detail: remoteRejected(state.detail, meta.requestId, payload ?? toRequestError(error)),
      }))
  },
})

export const selectClientOptions = (state: RootState) => state.clients.options
export const selectClientList = (state: RootState) => state.clients.list
export const selectClientDetail = (state: RootState) => state.clients.detail

export default clientsSlice.reducer
