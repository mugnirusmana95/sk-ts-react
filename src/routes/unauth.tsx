import HomePage from '~/pages/unauth/home'
import ScanQrPage from '~/pages/unauth/scanQr'
import UserAuthPage from '~/pages/unauth/userAuth'

export const unauthRoute = [
  { path: '/', element: <HomePage /> },
  { path: '/scan-qr', element: <ScanQrPage /> },
  { path: '/sign-in', element: <UserAuthPage /> }
]
