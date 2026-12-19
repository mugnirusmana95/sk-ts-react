import MenusPage from '~/pages/auth/menus'
import MenusDetailPage from '~/pages/auth/menuDetail'
import AllMenusPage from '~/pages/auth/allMenus'
import FavoritePage from '~/pages/auth/favorite'
import ProfilePage from '~/pages/auth/profile'
import ChatRoomPage from '~/pages/auth/chatroom'

export const authRoute = [
  { path: '/menus', element: <MenusPage /> },
  { path: '/all-menus', element: <AllMenusPage /> },
  { path: '/menu-detail/:id', element: <MenusDetailPage /> },
  { path: '/favorite', element: <FavoritePage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/chat', element: <ChatRoomPage /> },
]