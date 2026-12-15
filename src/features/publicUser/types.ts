import type { TPhoneCode } from '~/features/phoneCode/types'
import type { TTable } from '~/features/table/types'

export type TPublicUser = {
  id: string,
  title: string,
  name: string,
  phoneCodeId: string,
  phoneCode: TPhoneCode,
  phoneNumber: string,
}

export type TPublicUserProfile = {
  table: TTable
  publicUser: TPublicUser
}