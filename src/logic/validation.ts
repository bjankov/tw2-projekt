export type FieldErrors<T> = Partial<Record<keyof T, string>>

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const hasErrors = <T>(errors: FieldErrors<T>): boolean => Object.keys(errors).length > 0

export const required = (value: string, message: string): string | null =>
  value.trim() === '' ? message : null

export const matches = (value: string, pattern: RegExp, message: string): string | null =>
  pattern.test(value.trim()) ? null : message

export const lengthBetween = (value: string, min: number, max: number, message: string): string | null => {
  const { length } = value.trim()
  return length >= min && length <= max ? null : message
}

export const oneOf = (value: string, allowed: readonly string[], message: string): string | null =>
  allowed.includes(value) ? null : message

export const firstError = (...checks: (() => string | null)[]): string | null =>
  checks.reduce<string | null>((found, check) => found ?? check(), null)

export const collectErrors = <T>(entries: [keyof T, string | null][]): FieldErrors<T> =>
  Object.fromEntries(entries.filter(([, message]) => message !== null)) as FieldErrors<T>
