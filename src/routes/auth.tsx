import MenusPage from '~/pages/auth/menus'
import ProfilePage from '~/pages/auth/profile'

export const authRoute = [
  { path: '/menus', element: <MenusPage /> },
  { path: '/profile', element: <ProfilePage /> },
]