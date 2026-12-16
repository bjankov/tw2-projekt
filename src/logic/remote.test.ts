import { describe, expect, it } from 'vitest'
import type { RequestError } from '../types/api'
import { initialRemote, remoteFulfilled, remotePending, remoteRejected } from './remote'

const ERROR: RequestError = { kind: 'server', status: 500, message: 'x', fields: {} }

describe('remote request state', () => {
  it('starts idle and empty', () => {
    expect(initialRemote()).toEqual({ status: 'idle', result: null, error: null, requestId: null, key: null })
  })

  it('remembers the latest request and its key while loading', () => {
    const failed = remoteRejected(remotePending(initialRemote<number>(), 'a'), 'a', ERROR)
    expect(remotePending(failed, 'b', '7')).toEqual({
      status: 'loading',
      result: null,
      error: null,
      requestId: 'b',
      key: '7',
    })
  })

  it('stores the result of the latest request', () => {
    const loading = remotePending(initialRemote<number>(), 'a')
    expect(remoteFulfilled(loading, 'a', 42)).toMatchObject({ status: 'succeeded', result: 42 })
  })

  it('ignores responses from older requests', () => {
    const loading = remotePending(remotePending(initialRemote<number>(), 'old'), 'new')
    expect(remoteFulfilled(loading, 'old', 1)).toBe(loading)
    expect(remoteRejected(loading, 'old', ERROR)).toBe(loading)
  })

  it('does not change the state it was given', () => {
    const before = initialRemote<number>()
    const copy = { ...before }
    remotePending(before, 'a')
    expect(before).toEqual(copy)
  })
})
