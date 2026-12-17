import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import clientsReducer from './clientsSlice'
import devicesReducer from './devicesSlice'
import workOrdersReducer from './workOrdersSlice'
import { sessionListener } from './sessionListener'
import { setTokenSource } from '../services/http'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    clients: clientsReducer,
    devices: devicesReducer,
    workOrders: workOrdersReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(sessionListener.middleware),
})

setTokenSource(() => store.getState().auth.session?.token ?? null)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
