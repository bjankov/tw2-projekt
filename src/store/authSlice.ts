import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RequestError, RequestStatus } from '../types/api'
import type { LoginRequest, Session } from '../types/auth'
import type { RootState } from './index'
import { authService } from '../services/authService'
import { authStorage } from '../services/authStorage'
import { toRequestError } from '../logic/errors'
import { restoreSession } from '../logic/session'

interface AuthState {
  session: Session | null
  expired: boolean
  login: { status: RequestStatus; error: RequestError | null }
}

const initialState = (): AuthState => ({
  session: restoreSession(authStorage.load(), Date.now()),
  expired: false,
  login: { status: 'idle', error: null },
})

export const login = createAsyncThunk<Session, LoginRequest, { rejectValue: RequestError }>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      return await authService.login(credentials)
    } catch (error) {
      return rejectWithValue(toRequestError(error))
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => ({ ...state, session: null, expired: false }),
    sessionExpired: (state) => ({ ...state, session: null, expired: true }),
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => ({
        ...state,
        login: { status: 'loading', error: null },
      }))
      .addCase(login.fulfilled, (state, { payload }) => ({
        ...state,
        session: payload,
        expired: false,
        login: { status: 'succeeded', error: null },
      }))
      .addCase(login.rejected, (state, { payload, error }) => ({
        ...state,
        login: { status: 'failed', error: payload ?? toRequestError(error) },
      }))
  },
})

export const { logout, sessionExpired } = authSlice.actions

export const selectSession = (state: RootState) => state.auth.session
export const selectSessionExpired = (state: RootState) => state.auth.expired
export const selectLoginRequest = (state: RootState) => state.auth.login

export default authSlice.reducer
