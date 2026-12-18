import { isRecord } from './guards'

export interface NoticeState {
  notice: string
}

export const noticeFrom = (state: unknown): string | null =>
  isRecord(state) && typeof state.notice === 'string' && state.notice !== '' ? state.notice : null
