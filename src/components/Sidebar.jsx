import { NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Package, Home } from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/products', icon: Package, label: 'Products' },
]

const Sidebar = ({ mobileOpen, onClose }) => {
  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transform transition-transform lg:transform-none ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } lg:block`}
    >
      <div className="flex h-16 items-center gap-2 px-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white font-bold">
          IM
        </div>
        <span className="font-semibold text-gray-900 dark:text-white">Inventory</span>
      </div>
      <nav className="space-y-1 p-4">
        <Link
          to="/"
          onClick={() => onClose?.()}
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
        >
          <Home className="h-5 w-5" />
          Home
        </Link>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => onClose?.()}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
