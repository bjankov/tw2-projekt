import { describe, expect, it } from 'vitest'
import type { Device } from '../types/device'
import { toDeviceFormValues, toDeviceInput } from './deviceForm'

const DEVICE: Device = {
  id: 36,
  clientId: 22,
  type: 'laptop',
  brand: 'Lenovo',
  model: 'ThinkPad T14',
  serialNumber: '8RK4E4FPJVSL',
  client: { id: 22, name: 'Ema Vuković', email: 'ema@mail.hr', phone: '+385 91 504 9261' },
}

describe('device form mapping', () => {
  it('turns a device into form values without id or client', () => {
    expect(toDeviceFormValues(DEVICE)).toEqual({
      clientId: '22',
      type: 'laptop',
      brand: 'Lenovo',
      model: 'ThinkPad T14',
      serialNumber: '8RK4E4FPJVSL',
    })
  })

  it('turns form values into the body the API expects', () => {
    expect(toDeviceInput({ clientId: '22', type: 'phone', brand: ' Apple ', model: 'iPhone 13 ', serialNumber: 'ABC12345' })).toEqual({
      clientId: 22,
      type: 'phone',
      brand: 'Apple',
      model: 'iPhone 13',
      serialNumber: 'ABC12345',
    })
  })

  it('round-trips a device', () => {
    const { id: _id, client: _client, ...input } = DEVICE
    expect(toDeviceInput(toDeviceFormValues(DEVICE))).toEqual(input)
  })
})
