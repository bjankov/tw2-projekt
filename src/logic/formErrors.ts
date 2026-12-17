import type { FieldErrors } from './validation'

export const visibleFieldErrors = <T extends object>(
  clientErrors: FieldErrors<T>,
  serverErrors: Record<string, string>,
  submittedValues: T | null,
  values: T,
): FieldErrors<T> => {
  if (submittedValues === null) return {}
  const unchangedServerErrors = Object.fromEntries(
    Object.entries(serverErrors).filter(
      ([field]) => field in values && values[field as keyof T] === submittedValues[field as keyof T],
    ),
  )
  return { ...unchangedServerErrors, ...clientErrors }
}
