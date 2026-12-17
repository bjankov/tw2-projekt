import { createListenerMiddleware, isAnyOf, isRejectedWithValue } from '@reduxjs/toolkit'
import type { UnknownAction } from '@reduxjs/toolkit'
import type { AppDispatch, RootState } from './index'
import { authStorage } from '../services/authStorage'
import { isRequestError } from '../logic/errors'
import { login, logout, sessionExpired } from './authSlice'

const isUnauthorized = (action: UnknownAction): boolean =>
  isRejectedWithValue(action) && isRequestError(action.payload) && action.payload.kind === 'unauthorized'

export const sessionListener = createListenerMiddleware()

const startAppListening = sessionListener.startListening.withTypes<RootState, AppDispatch>()

startAppListening({
  actionCreator: login.fulfilled,
  effect: ({ payload }) => authStorage.save(payload),
})

startAppListening({
  matcher: isAnyOf(logout, sessionExpired),
  effect: () => authStorage.clear(),
})

startAppListening({
  predicate: (action, state) => isUnauthorized(action) && state.auth.session !== null,
  effect: (_action, { dispatch }) => {
    dispatch(sessionExpired())
  },
})
