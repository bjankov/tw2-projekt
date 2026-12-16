import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Paged, RequestError, RequestStatus } from '../types/api'
import type { Device } from '../types/device'
import type { ListQuery } from '../types/list'
import type { RootState } from './index'
import { deviceService } from '../services/deviceService'
import { toRequestError } from '../logic/errors'

interface ListState {
  status: RequestStatus
  result: Paged<Device> | null
  error: RequestError | null
  requestId: string | null
}

interface DevicesState {
  list: ListState
}

const initialState: DevicesState = {
  list: { status: 'idle', result: null, error: null, requestId: null },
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

const devicesSlice = createSlice({
  name: 'devices',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevices.pending, (state, action) => ({
        ...state,
        list: { ...state.list, status: 'loading', error: null, requestId: action.meta.requestId },
      }))
      .addCase(fetchDevices.fulfilled, (state, action) =>
        action.meta.requestId !== state.list.requestId
          ? state
          : { ...state, list: { ...state.list, status: 'succeeded', result: action.payload } },
      )
      .addCase(fetchDevices.rejected, (state, action) =>
        action.meta.requestId !== state.list.requestId
          ? state
          : {
              ...state,
              list: {
                ...state.list,
                status: 'failed',
                error: action.payload ?? toRequestError(action.error),
              },
            },
      )
  },
})

export const selectDeviceList = (state: RootState) => state.devices.list

export default devicesSlice.reducer
