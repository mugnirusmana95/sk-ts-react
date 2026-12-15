import type { TTable } from '~/features/table/types'
import type { TPublicUser } from '~/features/publicUser/types'
import { createStore } from '~/lib/create-store'

type TPubilcUserProfileState = {
  table: TTable,
  publicUser: TPublicUser
}

type PubilcUserState = {
  table: TTable | null,
  publicUser: TPublicUser | null
  signIn: (publicUser: TPublicUser) => void
  signOut: () => void
  profile: (payload: TPubilcUserProfileState) => void
}

export const usePublicUserStore = createStore<PubilcUserState>(
  (set) => ({
    table: null,

    publicUser: null,

    signIn: (publicUser) => set({ publicUser }, undefined, 'public-users/sign-in'),

    signOut: () => set({ table: null, publicUser: null }, undefined, 'public-user/sign-out'),

    profile: (payload: TPubilcUserProfileState) => set({ table: payload.table, publicUser: payload.publicUser }, undefined, 'public-users/profile')
  }),
  {
    name: 'publicUserStore',
    persist: {
      name: 'publicUser',
      partialize: (state) => ({
        publicUser: state.publicUser,
      }),
    },
  },
)

export const useIsPublicUserAuthed = () =>
  usePublicUserStore((s) => !!s.publicUser)