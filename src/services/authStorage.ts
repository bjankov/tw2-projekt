import type { Session } from '../types/auth'

const KEY = 'servisna-radionica.session'

export const authStorage = {
  load: (): string | null => localStorage.getItem(KEY),
  save: (session: Session): void => localStorage.setItem(KEY, JSON.stringify(session)),
  clear: (): void => localStorage.removeItem(KEY),
}
