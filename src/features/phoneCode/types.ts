import type { TCountry } from '~/features/country/types'

export type TPhoneCode = {
  id: string,
  countryId: string,
  country?: TCountry,
  code: string,
  isActive: string,
  createdAt: string,
  updatedAt: string,
}