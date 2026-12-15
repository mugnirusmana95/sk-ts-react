import { useLayoutEffect, useRef } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'

import { useIsPublicUserAuthed } from '~/stores/authPublicUser'

import Themebar from '~/components/themebar'
import BottomNavigation from '~/components/bottomNavigation'

const AuthLayout = () => {
  const isAuth = useIsPublicUserAuthed()
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [location.pathname])

  if (!isAuth) {
    const isLogout = location.state?.reason === 'logout'

    return (
      <Navigate
        to="/"
        replace
        state={isLogout ? null : { from: location }}
      />
    )
  }

  return (
    <div className="w-full flex flex-col items-center justify-center bg-theme-main font-quicksand relative isolate">
      <div className="w-full md:w-150 h-screen p-3 md:p-5 z-10 relative overflow-y-hidden">
        <Outlet />

        <BottomNavigation />
      </div>

      <div className="w-100 h-100 rounded-full duration-300 fixed -left-50 -top-50 opacity-10 bg-theme-accent z-5" />
      <div className="w-100 h-100 rounded-full duration-300 fixed -left-30 -top-60 opacity-5 bg-theme-accent z-5" />

      <div className="hidden md:block w-100 h-100 rounded-full duration-300 fixed -right-50 -bottom-50 opacity-10 bg-theme-accent z-5" />
      <div className="hidden md:block w-100 h-100 rounded-full duration-300 fixed -right-30 -bottom-60 opacity-5 bg-theme-accent z-5" />

      <div className="w-150 h-150 rounded-full duration-300 fixed -left-75 -bottom-75 opacity-10 bg-theme-other z-5" />
      <div className="w-150 h-150 rounded-full duration-300 fixed -left-40 -bottom-100 opacity-10 bg-theme-other z-5" />

      <Themebar top={'top-15'} />
    </div>
  )
}

export default AuthLayout

