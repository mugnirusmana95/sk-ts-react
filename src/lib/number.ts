export const formatNumber = (value?: number | string | null): string => {
  if (value === null || value === undefined || value === '') return '0'

  const num = Number(value)
  if (Number.isNaN(num)) return '0'

  return new Intl.NumberFormat('id-ID').format(num)
}