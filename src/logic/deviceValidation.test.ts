import { describe, expect, it } from 'vitest'
import type { DeviceFormValues } from './deviceForm'
import { validateDevice } from './deviceValidation'

const VALID: DeviceFormValues = {
  clientId: '22',
  type: 'laptop',
  brand: 'Lenovo',
  model: 'ThinkPad T14',
  serialNumber: '8RK4E4FPJVSL',
}

describe('validateDevice', () => {
  it('accepts a complete, valid device', () => {
    expect(validateDevice(VALID)).toEqual({})
  })

  it('requires every field', () => {
    const errors = validateDevice({ clientId: '', type: '', brand: ' ', model: '', serialNumber: '' })
    expect(Object.keys(errors).sort()).toEqual(['brand', 'clientId', 'model', 'serialNumber', 'type'])
  })

  it('checks the length of the brand after trimming', () => {
    expect(validateDevice({ ...VALID, brand: ' H ' }).brand).toBe('Proizvođač mora imati od 2 do 40 znakova.')
    expect(validateDevice({ ...VALID, brand: 'x'.repeat(41) }).brand).toBeDefined()
  })

  it('accepts only known device types', () => {
    expect(validateDevice({ ...VALID, type: 'toaster' }).type).toBe('Odaberite jednu od ponuđenih vrsta.')
  })

  it('applies the server rule for serial numbers', () => {
    expect(validateDevice({ ...VALID, serialNumber: 'ABC123' }).serialNumber).toBeDefined()
    expect(validateDevice({ ...VALID, serialNumber: 'abc12345' }).serialNumber).toBeDefined()
    expect(validateDevice({ ...VALID, serialNumber: 'ABC12345' }).serialNumber).toBeUndefined()
  })
})
