import { useMutation } from '@tanstack/react-query'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'

import { usePublicUserStore } from '~/stores/authPublicUser'
import { publicUserApi } from '~/features/publicUser/api'

export const usePublicUserSignIn = () => {
  const signIn = usePublicUserStore((s) => s.signIn)

  return useMutation({
    mutationKey: ['post-public-user-sign-in'],
    mutationFn: publicUserApi.signIn,
    onSuccess: (response) => {
      toast.success(response?.message ?? 'Login success')
      signIn(response?.data)
    },
  })
}

export const usePublicUserSignOut = () => {
  const signOut = usePublicUserStore((s) => s.signOut)

  return useMutation({
    mutationKey: ['post-public-user-sign-in'],
    mutationFn: publicUserApi.signOut,
    onSuccess: (response) => {
      toast.success(response?.message ?? 'Login success')
      signOut()
    },
  })
}

export const usePublicUserProfile = () => {
  const profile = usePublicUserStore((s) => s.profile)

  return useQuery({
    queryKey: ['get-public-user-profile'],
    queryFn: async () => {
      const response = await publicUserApi.profile()
      const data = {
        table: response.data.table,
        publicUser: response.data.publicUser
      }
      profile(data)
      return response?.data
    },
    staleTime: 60_000,
  })
}
