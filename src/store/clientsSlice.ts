import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Remote, RequestError } from '../types/api'
import type { Client } from '../types/client'
import type { RootState } from './index'
import { clientService } from '../services/clientService'
import { toRequestError } from '../logic/errors'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from '../logic/remote'

interface ClientsState {
  options: Remote<Client[]>
}

const initialState: ClientsState = {
  options: initialRemote(),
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
  },
})

export const selectClientOptions = (state: RootState) => state.clients.options

export default clientsSlice.reducer
