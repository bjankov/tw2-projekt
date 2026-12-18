export type PluralForms = readonly [one: string, few: string, many: string]

export const pluralForm = (count: number, [one, few, many]: PluralForms): string => {
  const lastDigit = count % 10
  const lastTwo = count % 100
  if (lastDigit === 1 && lastTwo !== 11) return one
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) return few
  return many
}

export const countLabel = (count: number, forms: PluralForms): string =>
  `${count} ${pluralForm(count, forms)}`
