import { isRecord } from './guards'

const isInternalPath = (path: unknown): path is string =>
  typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && path !== '/login'

export const redirectTarget = (state: unknown, fallback = '/devices'): string => {
  if (!isRecord(state) || !isRecord(state.from)) return fallback
  const { pathname, search } = state.from
  if (!isInternalPath(pathname)) return fallback
  return `${pathname}${typeof search === 'string' ? search : ''}`
}
