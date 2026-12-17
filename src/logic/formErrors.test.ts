import { describe, expect, it } from 'vitest'
import { visibleFieldErrors } from './formErrors'

const values = { brand: 'HP', serialNumber: 'ABC12345' }

describe('visibleFieldErrors', () => {
  it('shows nothing before the first submit', () => {
    expect(visibleFieldErrors({ brand: 'Prekratko' }, {}, null, values)).toEqual({})
  })

  it('shows client errors after a submit', () => {
    expect(visibleFieldErrors({ brand: 'Prekratko' }, {}, values, values)).toEqual({ brand: 'Prekratko' })
  })

  it('shows a server error while the field still has the submitted value', () => {
    const server = { serialNumber: 'Već postoji.' }
    expect(visibleFieldErrors({}, server, values, values)).toEqual(server)
  })

  it('hides a server error once the user changes that field', () => {
    const server = { serialNumber: 'Već postoji.' }
    expect(visibleFieldErrors({}, server, values, { ...values, serialNumber: 'XYZ12345' })).toEqual({})
  })

  it('prefers the client error and ignores unknown server fields', () => {
    const result = visibleFieldErrors({ brand: 'Klijent' }, { brand: 'Server', userId: 'x' }, values, values)
    expect(result).toEqual({ brand: 'Klijent' })
  })
})
