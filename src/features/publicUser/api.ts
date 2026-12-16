import { http, unwrap } from '~/lib/axios'
import type { ApiResponse } from '~/lib/api-types'
import type { TPublicUser, TPublicUserProfile } from '~/features/publicUser/types'
import { type TSignInSchema } from '~/validators/userAuth'

export const publicUserApi = {
  signIn: (payload: TSignInSchema) =>
    unwrap(http.post<ApiResponse<TPublicUser>>('/v1/fe/public-user/sign-in', payload)),

  signOut: () => unwrap(http.post<ApiResponse>('/v1/fe/public-user/sign-out')),

  profile: () => unwrap(http.get<ApiResponse<TPublicUserProfile>>('/v1/fe/public-user/profile')),
}
