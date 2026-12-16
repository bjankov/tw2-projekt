import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Id, Remote, RequestError } from '../types/api'
import type { WorkOrder } from '../types/workOrder'
import type { RootState } from './index'
import { workOrderService } from '../services/workOrderService'
import { toRequestError } from '../logic/errors'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from '../logic/remote'

interface WorkOrdersState {
  forDevice: Remote<WorkOrder[]>
}

const initialState: WorkOrdersState = {
  forDevice: initialRemote(),
}

export const fetchDeviceWorkOrders = createAsyncThunk<WorkOrder[], Id, { rejectValue: RequestError }>(
  'workOrders/fetchForDevice',
  async (deviceId, { rejectWithValue }) => {
    try {
      return await workOrderService.listForDevice(deviceId)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

const workOrdersSlice = createSlice({
  name: 'workOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeviceWorkOrders.pending, (state, { meta }) => ({
        ...state,
        forDevice: remotePending(state.forDevice, meta.requestId, String(meta.arg)),
      }))
      .addCase(fetchDeviceWorkOrders.fulfilled, (state, { meta, payload }) => ({
        ...state,
        forDevice: remoteFulfilled(state.forDevice, meta.requestId, payload),
      }))
      .addCase(fetchDeviceWorkOrders.rejected, (state, { meta, payload, error }) => ({
        ...state,
        forDevice: remoteRejected(state.forDevice, meta.requestId, payload ?? toRequestError(error)),
      }))
  },
})

export const selectDeviceWorkOrders = (state: RootState) => state.workOrders.forDevice

export default workOrdersSlice.reducer
