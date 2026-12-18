import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Id, Paged, Remote, RequestError } from '../types/api'
import type { Device, DeviceInput } from '../types/device'
import type { ListQuery } from '../types/list'
import type { RootState } from './index'
import { deviceService } from '../services/deviceService'
import { toRequestError } from '../logic/errors'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from '../logic/remote'

interface DevicesState {
  list: Remote<Paged<Device>>
  detail: Remote<Device>
  save: Remote<Device>
  removal: Remote<Id>
}

const initialState: DevicesState = {
  list: initialRemote(),
  detail: initialRemote(),
  save: initialRemote(),
  removal: initialRemote(),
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

export const createDevice = createAsyncThunk<Device, DeviceInput, { rejectValue: RequestError }>(
  'devices/create',
  async (input, { rejectWithValue }) => {
    try {
      return await deviceService.create(input)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

export const updateDevice = createAsyncThunk<Device, { id: Id; input: DeviceInput }, { rejectValue: RequestError }>(
  'devices/update',
  async ({ id, input }, { rejectWithValue }) => {
    try {
      await deviceService.update(id, input)
      return await deviceService.get(id)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

export const deleteDevice = createAsyncThunk<Id, Id, { rejectValue: RequestError }>(
  'devices/delete',
  async (id, { rejectWithValue }) => {
    try {
      await deviceService.remove(id)
      return id
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

const savePending = (state: DevicesState, requestId: string): DevicesState => ({
  ...state,
  save: remotePending(state.save, requestId),
})

const saveRejected = (state: DevicesState, requestId: string, error: RequestError): DevicesState => ({
  ...state,
  save: remoteRejected(state.save, requestId, error),
})

const devicesSlice = createSlice({
  name: 'devices',
  initialState,
  reducers: {
    resetSave: (state) => ({ ...state, save: initialRemote<Device>() }),
    resetRemoval: (state) => ({ ...state, removal: initialRemote<Id>() }),
  },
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
      .addCase(createDevice.pending, (state, { meta }) => savePending(state, meta.requestId))
      .addCase(createDevice.fulfilled, (state, { meta, payload }) => ({
        ...state,
        save: remoteFulfilled(state.save, meta.requestId, payload),
      }))
      .addCase(createDevice.rejected, (state, { meta, payload, error }) =>
        saveRejected(state, meta.requestId, payload ?? toRequestError(error)),
      )
      .addCase(updateDevice.pending, (state, { meta }) => savePending(state, meta.requestId))
      .addCase(updateDevice.fulfilled, (state, { meta, payload }) => ({
        ...state,
        save: remoteFulfilled(state.save, meta.requestId, payload),
        detail: state.detail.key === String(payload.id) ? { ...state.detail, result: payload } : state.detail,
      }))
      .addCase(updateDevice.rejected, (state, { meta, payload, error }) =>
        saveRejected(state, meta.requestId, payload ?? toRequestError(error)),
      )
      .addCase(deleteDevice.pending, (state, { meta }) => ({
        ...state,
        removal: remotePending(state.removal, meta.requestId, String(meta.arg)),
      }))
      .addCase(deleteDevice.fulfilled, (state, { meta, payload }) => ({
        ...state,
        removal: remoteFulfilled(state.removal, meta.requestId, payload),
      }))
      .addCase(deleteDevice.rejected, (state, { meta, payload, error }) => ({
        ...state,
        removal: remoteRejected(state.removal, meta.requestId, payload ?? toRequestError(error)),
      }))
  },
})

export const selectDeviceList = (state: RootState) => state.devices.list
export const selectDeviceDetail = (state: RootState) => state.devices.detail
export const selectDeviceSave = (state: RootState) => state.devices.save
export const selectDeviceRemoval = (state: RootState) => state.devices.removal

export const { resetSave, resetRemoval } = devicesSlice.actions

export default devicesSlice.reducer
