import { NavLink } from 'react-router'
import {
  CiHome,
  CiGrid41,
  CiHeart,
  CiShoppingCart,
  CiReceipt,
  CiUser,
} from 'react-icons/ci'

const navigation = [
  { label: 'Home', icon: CiHome, path: '/menus' },
  { label: 'All Menus', icon: CiGrid41, path: '/all-menus' },
  { label: 'Favorite', icon: CiHeart, path: '/favorite' }, //later show only user login
  { label: 'Keranjang', icon: CiShoppingCart, path: '/cart' },
  { label: 'Transaksi', icon: CiReceipt, path: '/transactions' },
  { label: 'Profile', icon: CiUser, path: '/profile' },
]

const BottomNavigation = () => {
  return (
    <div className="fixed bottom-0 left-1/2 z-50 w-full -translate-x-1/2 px-3 md:w-150 md:px-5">
      <div className="flex h-16 w-full flex-row rounded-t-2xl border border-theme-border bg-theme-surface">
        {navigation.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `group flex w-full flex-1 flex-col items-center justify-center gap-1 rounded-t-xl duration-200 ${isActive
                ? 'bg-theme-accent-soft text-theme-accent'
                : 'text-theme-muted hover:bg-theme-hover hover:text-theme-text group-hover:text-theme-accent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="size-6 shrink-0" />
                <span
                  className={`text-[10px] transition-all duration-200 ${isActive
                    ? 'font-extrabold text-theme-accent'
                    : 'font-light group-hover:font-extrabold group-hover:text-theme-accent'
                    }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default BottomNavigation