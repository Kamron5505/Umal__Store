import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Search,
  Eye, ShoppingBag, Trash2, ChevronDown
} from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'
import type { OrderStatus } from '@/types'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'

const STATUS_FILTERS: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'Barchasi', value: 'all' },
  { label: 'Kutilmoqda', value: 'pending' },
  { label: 'Tasdiqlangan', value: 'confirmed' },
  { label: 'Yuborilgan', value: 'shipped' },
  { label: 'Yetkazilgan', value: 'delivered' },
  { label: 'Bekor', value: 'cancelled' },
]

const STATUS_STYLES: Record<string, string> = {
  pending: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5',
  confirmed: 'text-blue-400 border-blue-400/30 bg-blue-400/5',
  shipped: 'text-purple-400 border-purple-400/30 bg-purple-400/5',
  delivered: 'text-green-400 border-green-400/30 bg-green-400/5',
  cancelled: 'text-red-400 border-red-400/30 bg-red-400/5',
}

const STATUS_LABELS: Record<string, string> = {
  pending: 'Kutilmoqda',
  confirmed: 'Tasdiqlangan',
  shipped: 'Yuborilgan',
  delivered: 'Yetkazilgan',
  cancelled: 'Bekor qilingan',
}

export function AdminOrders() {
  const { orders, updateOrderStatus, deleteOrder } = useAdminStore()
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredOrders = orders.filter((order) => {
    if (statusFilter !== 'all' && order.status !== statusFilter) return false
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.customerPhone.includes(q)
      )
    }
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl md:text-2xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
          Buyurtmalar
        </h1>
        <p className="text-xs text-white/30 mt-1 font-[family-name:var(--font-small)]">
          {orders.length} ta buyurtma
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={cn(
                'px-4 py-2 text-[11px] uppercase tracking-wider border transition-colors font-[family-name:var(--font-small)]',
                statusFilter === f.value
                  ? 'bg-gold text-white border-gold'
                  : 'border-white/10 text-white/40 hover:text-white/70 hover:border-white/30'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative md:ml-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
          <input
            type="text"
            placeholder="Qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 h-9 pl-9 pr-3 bg-white/5 border border-white/10 text-white/70 text-xs focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)] placeholder:text-white/20"
          />
        </div>
      </div>

      {/* Orders list */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-20 border border-white/5">
          <ShoppingBag size={40} className="mx-auto text-white/10 mb-4" />
          <p className="text-sm text-white/20 font-[family-name:var(--font-body)]">
            {searchQuery ? 'Hech narsa topilmadi' : 'Hali buyurtmalar yo\'q'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="bg-[#111] border border-white/5 p-4 md:p-5 hover:border-white/10 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-medium text-white/80 font-[family-name:var(--font-body)]">
                      {order.id}
                    </span>
                    <span className={cn(
                      'text-[10px] px-2 py-0.5 border uppercase tracking-wider font-[family-name:var(--font-small)]',
                      STATUS_STYLES[order.status]
                    )}>
                      {STATUS_LABELS[order.status]}
                    </span>
                  </div>
                  <p className="text-sm text-white/40 font-[family-name:var(--font-body)]">
                    {order.customerName} · {order.customerPhone}
                  </p>
                  <p className="text-xs text-white/20 font-[family-name:var(--font-small)] mt-0.5">
                    {order.items.length} ta mahsulot · {new Date(order.createdAt).toLocaleDateString('uz-UZ')}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-base font-[family-name:var(--font-heading-alt)] text-gold font-light">
                    {formatPrice(order.totalPrice)}
                  </span>

                  {/* Quick status change */}
                  <div className="relative group">
                    <button className="h-8 px-3 text-[10px] uppercase tracking-wider border border-white/10 text-white/40 hover:text-white/70 font-[family-name:var(--font-small)] flex items-center gap-1">
                      Holat <ChevronDown size={10} />
                    </button>
                    <div className="absolute right-0 top-full mt-1 w-40 bg-[#1a1a1a] border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      {(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map((s) => (
                        <button
                          key={s}
                          onClick={() => updateOrderStatus(order.id, s)}
                          className={cn(
                            'w-full text-left px-4 py-2 text-xs hover:bg-white/5 transition-colors font-[family-name:var(--font-body)]',
                            order.status === s ? 'text-gold' : 'text-white/50'
                          )}
                        >
                          {STATUS_LABELS[s]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/admin/orders/${order.id}`}
                    className="h-8 w-8 flex items-center justify-center text-white/30 hover:text-gold transition-colors"
                  >
                    <Eye size={14} />
                  </Link>

                  <button
                    onClick={() => {
                      if (confirm('Buyurtmani o\'chirishni tasdiqlaysizmi?')) {
                        deleteOrder(order.id)
                      }
                    }}
                    className="h-8 w-8 flex items-center justify-center text-white/20 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
