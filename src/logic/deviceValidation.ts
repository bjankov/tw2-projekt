import type { DeviceFormValues } from './deviceForm'
import type { FieldErrors } from './validation'
import { DEVICE_TYPES } from '../types/device'
import { collectErrors, firstError, lengthBetween, matches, oneOf, required } from './validation'

export const SERIAL_NUMBER_PATTERN = /^[A-Z0-9]{8,14}$/

export const validateDevice = (values: DeviceFormValues): FieldErrors<DeviceFormValues> =>
  collectErrors<DeviceFormValues>([
    ['clientId', required(values.clientId, 'Odaberite klijenta.')],
    [
      'type',
      firstError(
        () => required(values.type, 'Odaberite vrstu uređaja.'),
        () => oneOf(values.type, DEVICE_TYPES, 'Odaberite jednu od ponuđenih vrsta.'),
      ),
    ],
    [
      'brand',
      firstError(
        () => required(values.brand, 'Unesite proizvođača.'),
        () => lengthBetween(values.brand, 2, 40, 'Proizvođač mora imati od 2 do 40 znakova.'),
      ),
    ],
    [
      'model',
      firstError(
        () => required(values.model, 'Unesite model.'),
        () => lengthBetween(values.model, 1, 60, 'Model može imati najviše 60 znakova.'),
      ),
    ],
    [
      'serialNumber',
      firstError(
        () => required(values.serialNumber, 'Unesite serijski broj.'),
        () =>
          matches(values.serialNumber, SERIAL_NUMBER_PATTERN, 'Serijski broj sadrži 8 do 14 velikih slova i znamenaka.'),
      ),
    ],
  ])
