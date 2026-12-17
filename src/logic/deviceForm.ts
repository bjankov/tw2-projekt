import type { Device, DeviceInput, DeviceType } from '../types/device'
import { DEVICE_TYPES } from '../types/device'

export interface DeviceFormValues {
  clientId: string
  type: string
  brand: string
  model: string
  serialNumber: string
}

export const EMPTY_DEVICE_FORM: DeviceFormValues = {
  clientId: '',
  type: '',
  brand: '',
  model: '',
  serialNumber: '',
}

const isDeviceType = (value: string): value is DeviceType =>
  DEVICE_TYPES.some((type) => type === value)

export const toDeviceFormValues = ({ clientId, type, brand, model, serialNumber }: Device): DeviceFormValues => ({
  clientId: String(clientId),
  type,
  brand,
  model,
  serialNumber,
})

export const toDeviceInput = (values: DeviceFormValues): DeviceInput => ({
  clientId: Number(values.clientId),
  type: isDeviceType(values.type) ? values.type : DEVICE_TYPES[0],
  brand: values.brand.trim(),
  model: values.model.trim(),
  serialNumber: values.serialNumber.trim(),
})
