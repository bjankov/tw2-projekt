import { describe, expect, it } from 'vitest'
import { keyedView, requestView } from './requestView'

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

describe('keyedView', () => {
  const succeeded = { status: 'succeeded' as const, result: 1, error: null, requestId: 'a', key: '7' }

  it('uses the request status when the data belongs to the wanted key', () => {
    expect(keyedView(succeeded, '7', 1)).toBe('success')
  })

  it('shows loading while the data still belongs to another record', () => {
    expect(keyedView(succeeded, '8', 1)).toBe('loading')
  })
})
