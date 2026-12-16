import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Id, Paged, Remote, RequestError } from '../types/api'
import type { Device } from '../types/device'
import type { ListQuery } from '../types/list'
import type { RootState } from './index'
import { deviceService } from '../services/deviceService'
import { toRequestError } from '../logic/errors'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from '../logic/remote'

interface DevicesState {
  list: Remote<Paged<Device>>
  detail: Remote<Device>
}

const initialState: DevicesState = {
  list: initialRemote(),
  detail: initialRemote(),
}

export const fetchDevices = createAsyncThunk<Paged<Device>, ListQuery, { rejectValue: RequestError }>(
  'devices/fetchList',
  async (query, { rejectWithValue }) => {
    try {
      return await deviceService.list(query)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

export const fetchDevice = createAsyncThunk<Device, Id, { rejectValue: RequestError }>(
  'devices/fetchOne',
  async (id, { rejectWithValue }) => {
    try {
      return await deviceService.get(id)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

const devicesSlice = createSlice({
  name: 'devices',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevices.pending, (state, { meta }) => ({
        ...state,
        list: remotePending(state.list, meta.requestId),
      }))
      .addCase(fetchDevices.fulfilled, (state, { meta, payload }) => ({
        ...state,
        list: remoteFulfilled(state.list, meta.requestId, payload),
      }))
      .addCase(fetchDevices.rejected, (state, { meta, payload, error }) => ({
        ...state,
        list: remoteRejected(state.list, meta.requestId, payload ?? toRequestError(error)),
      }))
      .addCase(fetchDevice.pending, (state, { meta }) => ({
        ...state,
        detail: remotePending(state.detail, meta.requestId, String(meta.arg)),
      }))
      .addCase(fetchDevice.fulfilled, (state, { meta, payload }) => ({
        ...state,
        detail: remoteFulfilled(state.detail, meta.requestId, payload),
      }))
      .addCase(fetchDevice.rejected, (state, { meta, payload, error }) => ({
        ...state,
        detail: remoteRejected(state.detail, meta.requestId, payload ?? toRequestError(error)),
      }))
  },
})

export const selectDeviceList = (state: RootState) => state.devices.list
export const selectDeviceDetail = (state: RootState) => state.devices.detail

export default devicesSlice.reducer
