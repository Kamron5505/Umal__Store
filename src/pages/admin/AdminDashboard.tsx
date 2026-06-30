import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ShoppingBag, Package, DollarSign, Clock, TrendingUp,
  ArrowRight, CheckCircle, XCircle, Truck, AlertCircle
} from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'

export function AdminDashboard() {
  const { orders } = useAdminStore()

  const stats = useMemo(() => {
    const totalOrders = orders.length
    const pendingOrders = orders.filter((o) => o.status === 'pending').length
    const confirmedOrders = orders.filter((o) => o.status === 'confirmed').length
    const deliveredOrders = orders.filter((o) => o.status === 'delivered').length
    const cancelledOrders = orders.filter((o) => o.status === 'cancelled').length
    const totalRevenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.totalPrice, 0)

    return { totalOrders, pendingOrders, confirmedOrders, deliveredOrders, cancelledOrders, totalRevenue }
  }, [orders])

  const recentOrders = orders.slice(0, 5)

  const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
    pending: { icon: Clock, color: 'text-yellow-400', label: 'Kutilmoqda' },
    confirmed: { icon: CheckCircle, color: 'text-blue-400', label: 'Tasdiqlangan' },
    shipped: { icon: Truck, color: 'text-purple-400', label: 'Yuborilgan' },
    delivered: { icon: CheckCircle, color: 'text-green-400', label: 'Yetkazilgan' },
    cancelled: { icon: XCircle, color: 'text-red-400', label: 'Bekor qilingan' },
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl md:text-2xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
          Dashboard
        </h1>
        <p className="text-xs text-white/30 mt-1 font-[family-name:var(--font-small)]">
          UMAL Store boshqaruv paneli
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: ShoppingBag, label: 'Jami buyurtmalar', value: stats.totalOrders, color: 'text-gold', bg: 'bg-gold/10' },
          { icon: Clock, label: 'Kutilayotgan', value: stats.pendingOrders, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
          { icon: CheckCircle, label: 'Yetkazilgan', value: stats.deliveredOrders, color: 'text-green-400', bg: 'bg-green-400/10' },
          { icon: DollarSign, label: 'Umumiy daromad', value: formatPrice(stats.totalRevenue), color: 'text-gold', bg: 'bg-gold/10' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn('p-5 border border-white/5', stat.bg)}
          >
            <div className="flex items-center gap-3 mb-3">
              <stat.icon size={16} className={stat.color} />
              <span className="text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">
                {stat.label}
              </span>
            </div>
            <p className={cn('text-2xl font-[family-name:var(--font-heading-alt)] font-light', stat.color)}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts / Status breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status breakdown */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
            Buyurtma holati
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Kutilmoqda', count: stats.pendingOrders, color: 'bg-yellow-400' },
              { label: 'Tasdiqlangan', count: stats.confirmedOrders, color: 'bg-blue-400' },
              { label: 'Yuborilgan', count: orders.filter(o => o.status === 'shipped').length, color: 'bg-purple-400' },
              { label: 'Yetkazilgan', count: stats.deliveredOrders, color: 'bg-green-400' },
              { label: 'Bekor qilingan', count: stats.cancelledOrders, color: 'bg-red-400' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <div className={cn('w-2 h-2', item.color)} />
                <span className="flex-1 text-white/50 font-[family-name:var(--font-body)]">{item.label}</span>
                <span className="text-white/70 font-[family-name:var(--font-body)]">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
            Tezkor amallar
          </h3>
          <div className="space-y-2">
            <Link
              to="/admin/orders"
              className="flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-white/10 transition-colors text-sm text-white/60 hover:text-white font-[family-name:var(--font-body)]"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={14} />
                Buyurtmalarni ko'rish
              </div>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/admin/products"
              className="flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-white/10 transition-colors text-sm text-white/60 hover:text-white font-[family-name:var(--font-body)]"
            >
              <div className="flex items-center gap-3">
                <Package size={14} />
                Mahsulotlarni boshqarish
              </div>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/admin/products/new"
              className="flex items-center justify-between px-4 py-3 bg-gold/10 hover:bg-gold/20 transition-colors text-sm text-gold"
            >
              <div className="flex items-center gap-3">
                <TrendingUp size={14} />
                Yangi mahsulot qo'shish
              </div>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Recent orders */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
            So'nggi buyurtmalar
          </h3>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-white/20 font-[family-name:var(--font-body)]">Hali buyurtmalar yo'q</p>
          ) : (
            <div className="space-y-2">
              {recentOrders.map((order) => {
                const StatusIcon = statusConfig[order.status]?.icon || AlertCircle
                return (
                  <Link
                    key={order.id}
                    to={`/admin/orders/${order.id}`}
                    className="flex items-center justify-between px-3 py-2 bg-white/[0.02] hover:bg-white/[0.06] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-white/70 font-[family-name:var(--font-body)]">{order.id}</p>
                      <p className="text-[10px] text-white/30 font-[family-name:var(--font-small)]">
                        {new Date(order.createdAt).toLocaleDateString('uz-UZ')}
                      </p>
                    </div>
                    <StatusIcon size={12} className={statusConfig[order.status]?.color || 'text-white/30'} />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
