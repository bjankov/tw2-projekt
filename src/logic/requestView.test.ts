import { describe, expect, it } from 'vitest'
import { requestView } from './requestView'

describe('requestView', () => {
  it('passes idle and loading through regardless of item count', () => {
    expect(requestView('idle', 0)).toBe('idle')
    expect(requestView('loading', 5)).toBe('loading')
  })

  it('maps failed to error', () => {
    expect(requestView('failed', 0)).toBe('error')
  })

  it('distinguishes an empty result from a successful one', () => {
    expect(requestView('succeeded', 0)).toBe('empty')
    expect(requestView('succeeded', 3)).toBe('success')
  })
})
