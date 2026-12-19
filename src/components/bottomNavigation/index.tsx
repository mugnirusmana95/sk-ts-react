import { NavLink } from 'react-router'
import { type IconType } from 'react-icons'
import {
  CiHome,
  CiGrid41,
  CiHeart,
  CiShoppingCart,
  CiReceipt,
  CiUser,
} from 'react-icons/ci'

type TNavigationItem = {
  label: string
  icon: IconType
  path: string
  badge?: number
  type?: 'count' | 'dot'
}

const navigation: TNavigationItem[] = [
  { label: 'Home', icon: CiHome, path: '/menus' },
  { label: 'All Menus', icon: CiGrid41, path: '/all-menus' },
  { label: 'Favorite', icon: CiHeart, path: '/favorite' }, // later show only user login
  { label: 'Keranjang', icon: CiShoppingCart, path: '/cart', badge: 100, type: 'count' },
  { label: 'Transaksi', icon: CiReceipt, path: '/transactions' },
  { label: 'Profile', icon: CiUser, path: '/profile' },
]

const BottomNavigation = () => {
  const renderBadge = (badge?: number, type: 'count' | 'dot' = 'count') => {
    if (!badge || badge <= 0) return null

    if (type === 'dot') {
      return (
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-theme-surface" />
        </span>
      )
    }

    const displayBadge = badge > 99 ? '99+' : badge

    return (
      <span className="absolute -top-1.5 -right-2.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-theme-surface">
        {displayBadge}
      </span>
    )
  }

  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full -translate-x-1/2 px-3 md:w-150 md:px-5">
      <div className="flex h-16 w-full flex-row rounded-t-2xl border border-theme-border bg-theme-surface">
        {navigation.map(({ label, icon: Icon, path, badge, type }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `group flex w-full flex-1 flex-col items-center justify-center gap-1 rounded-t-xl duration-200 ${isActive
                ? 'bg-theme-accent-soft text-theme-accent'
                : 'text-theme-muted hover:bg-theme-hover hover:text-theme-text'
              }`
            }
          >
            {({ isActive }) => (
              <div className="flex w-fit flex-col items-center gap-1">
                <div className="relative">
                  <Icon className="size-6 shrink-0" />
                  {renderBadge(badge, type)}
                </div>
                <span
                  className={`text-[10px] transition-all duration-200 ${isActive
                    ? 'text-theme-accent'
                    : 'font-light group-hover:text-theme-accent'
                    }`}
                >
                  {label}
                </span>
              </div>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default BottomNavigation