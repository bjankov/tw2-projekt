const PRICE = new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' })

export const formatPrice = (amount: number): string => PRICE.format(amount)

export const formatDate = (isoDate: string | null | undefined): string => {
  if (!isoDate) return '—'
  const [year, month, day] = isoDate.split('-')
  return `${Number(day)}. ${Number(month)}. ${year}.`
}
