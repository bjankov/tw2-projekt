import { describe, expect, it } from 'vitest'
import { noticeFrom } from './notice'

describe('noticeFrom', () => {
  it('reads the message left by the previous page', () => {
    expect(noticeFrom({ notice: 'Uređaj je obrisan.' })).toBe('Uređaj je obrisan.')
  })

  it('ignores missing, empty or malformed state', () => {
    expect(noticeFrom(null)).toBeNull()
    expect(noticeFrom({})).toBeNull()
    expect(noticeFrom({ notice: '' })).toBeNull()
    expect(noticeFrom({ notice: 42 })).toBeNull()
  })
})
