import { configureStore } from '@reduxjs/toolkit'
import devicesReducer from './devicesSlice'
import workOrdersReducer from './workOrdersSlice'

export const store = configureStore({
  reducer: {
    devices: devicesReducer,
    workOrders: workOrdersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
