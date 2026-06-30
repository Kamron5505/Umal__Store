import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ShoppingBag, Package, LogOut, Menu, X,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: ShoppingBag, label: 'Buyurtmalar', href: '/admin/orders' },
  { icon: Package, label: 'Mahsulotlar', href: '/admin/products' },
]

export function AdminLayout() {
  const { isAuthenticated, orders, logout } = useAdminStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthenticated && location.pathname !== '/admin/login') {
    return <Navigate to="/admin/login" replace />
  }

  if (location.pathname === '/admin/login') {
    return <Outlet />
  }

  const pendingOrders = orders.filter((o) => o.status === 'pending').length

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#111] border-r border-white/5 flex flex-col transition-transform duration-300 md:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <Link to="/admin" className="flex items-center gap-3">
            <img
              src="/images/logo.jpg"
              alt="UMAL"
              className="h-8 w-auto object-contain brightness-0 invert opacity-80"
            />
            <span className="font-[family-name:var(--font-heading-alt)] text-white text-lg font-light italic">
              Admin
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = item.href === '/admin'
              ? location.pathname === '/admin'
              : location.pathname.startsWith(item.href)

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 font-[family-name:var(--font-body)] group',
                  isActive
                    ? 'bg-gold/10 text-gold border-l-2 border-gold'
                    : 'text-white/40 hover:text-white/80 hover:bg-white/5 border-l-2 border-transparent'
                )}
              >
                <item.icon size={16} />
                <span className="flex-1">{item.label}</span>
                {item.label === 'Buyurtmalar' && pendingOrders > 0 && (
                  <span className="h-5 min-w-[20px] px-1.5 bg-gold text-white text-[10px] flex items-center justify-center font-medium">
                    {pendingOrders}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/30 hover:text-white/60 transition-colors font-[family-name:var(--font-body)]"
          >
            <ChevronRight size={14} />
            Saytga qaytish
          </Link>
          <button
            onClick={() => { logout(); navigate('/admin/login') }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/30 hover:text-red-400 transition-colors font-[family-name:var(--font-body)]"
          >
            <LogOut size={14} />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-[#111] border-b border-white/5 flex items-center justify-between px-4 md:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-white/50 hover:text-white"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-xs text-white/30 font-[family-name:var(--font-small)]">
              {orders.length} ta buyurtma
            </span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-white/50"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
