import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Clock, CheckCircle, XCircle, Truck,
  Phone, User, MessageSquare, Trash2, ShoppingBag
} from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'
import type { OrderStatus } from '@/types'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'

const STATUS_OPTIONS: { value: OrderStatus; label: string; icon: any; color: string }[] = [
  { value: 'pending', label: 'Kutilmoqda', icon: Clock, color: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5' },
  { value: 'confirmed', label: 'Tasdiqlangan', icon: CheckCircle, color: 'text-blue-400 border-blue-400/30 bg-blue-400/5' },
  { value: 'shipped', label: 'Yuborilgan', icon: Truck, color: 'text-purple-400 border-purple-400/30 bg-purple-400/5' },
  { value: 'delivered', label: 'Yetkazilgan', icon: CheckCircle, color: 'text-green-400 border-green-400/30 bg-green-400/5' },
  { value: 'cancelled', label: 'Bekor qilingan', icon: XCircle, color: 'text-red-400 border-red-400/30 bg-red-400/5' },
]

export function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getOrderById, updateOrderStatus, updateOrderNote, deleteOrder } = useAdminStore()
  const [note, setNote] = useState('')

  const order = id ? getOrderById(id) : undefined

  if (!order) {
    return (
      <div className="text-center py-20">
        <ShoppingBag size={40} className="mx-auto text-white/10 mb-4" />
        <p className="text-sm text-white/30 font-[family-name:var(--font-body)] mb-4">Buyurtma topilmadi</p>
        <Link to="/admin/orders" className="text-gold text-sm hover:underline font-[family-name:var(--font-body)]">
          Buyurtmalar ro'yxatiga qaytish
        </Link>
      </div>
    )
  }

  const handleStatusChange = (status: OrderStatus) => {
    updateOrderStatus(order.id, status)
  }

  const handleSaveNote = () => {
    if (note.trim()) {
      updateOrderNote(order.id, note.trim())
      setNote('')
    }
  }

  const currentStatusInfo = STATUS_OPTIONS.find((s) => s.value === order.status)

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link
        to="/admin/orders"
        className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-gold transition-colors font-[family-name:var(--font-small)] uppercase tracking-wider"
      >
        <ArrowLeft size={12} />
        Buyurtmalarga qaytish
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
            {order.id}
          </h1>
          <p className="text-xs text-white/30 mt-1 font-[family-name:var(--font-small)]">
            {new Date(order.createdAt).toLocaleString('uz-UZ')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {currentStatusInfo && (
            <span className={cn('px-4 py-2 text-xs border flex items-center gap-2 font-[family-name:var(--font-small)]', currentStatusInfo.color)}>
              <currentStatusInfo.icon size={12} />
              {currentStatusInfo.label}
            </span>
          )}
          <button
            onClick={() => {
              if (confirm('O\'chirishni tasdiqlaysizmi?')) {
                deleteOrder(order.id)
                navigate('/admin/orders')
              }
            }}
            className="h-9 px-3 flex items-center gap-1.5 text-xs text-white/30 hover:text-red-400 border border-white/10 hover:border-red-400/30 transition-colors font-[family-name:var(--font-small)]"
          >
            <Trash2 size={12} />
            O'chirish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Order items */}
        <div className="md:col-span-2 space-y-4">
          <div className="border border-white/5 p-5 bg-[#111]">
            <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
              Mahsulotlar ({order.items.length} ta)
            </h3>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <motion.div
                  key={`${item.product.id}-${item.color.hex}-${item.size}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 py-3 border-b border-white/5 last:border-0"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-16 shrink-0 object-cover"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/80 font-[family-name:var(--font-body)]">{item.product.name}</p>
                    <p className="text-[11px] text-white/30 font-[family-name:var(--font-small)]">
                      {item.color.name} · O'lcham {item.size} · {item.quantity} dona
                    </p>
                  </div>
                  <p className="text-sm text-gold font-[family-name:var(--font-heading-alt)] font-light">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 mt-2 border-t border-white/5">
              <span className="text-sm text-white/50 font-[family-name:var(--font-body)]">Jami</span>
              <span className="text-lg text-gold font-[family-name:var(--font-heading-alt)] font-light">
                {formatPrice(order.totalPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Customer info */}
          <div className="border border-white/5 p-5 bg-[#111]">
            <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
              Mijoz ma'lumotlari
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User size={14} className="text-white/20" />
                <span className="text-sm text-white/70 font-[family-name:var(--font-body)]">{order.customerName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-white/20" />
                <span className="text-sm text-white/70 font-[family-name:var(--font-body)]">{order.customerPhone}</span>
              </div>
              <a
                href={`https://t.me/umal_store_admin?text=Salom! Buyurtma: ${order.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-gold hover:underline font-[family-name:var(--font-small)]"
              >
                <MessageSquare size={12} />
                Telegram'da bog'lanish
              </a>
            </div>
          </div>

          {/* Status management */}
          <div className="border border-white/5 p-5 bg-[#111]">
            <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
              Holatni o'zgartirish
            </h3>
            <div className="space-y-1.5">
              {STATUS_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 text-xs transition-colors font-[family-name:var(--font-body)]',
                    order.status === option.value
                      ? option.color
                      : 'text-white/30 hover:text-white/60 hover:bg-white/5'
                  )}
                >
                  <option.icon size={12} />
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="border border-white/5 p-5 bg-[#111]">
            <h3 className="text-xs uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-4">
              Eslatma
            </h3>
            {order.note && (
              <p className="text-xs text-white/50 mb-3 font-[family-name:var(--font-body)] italic">
                "{order.note}"
              </p>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Eslatma qo'shish..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="flex-1 h-9 px-3 bg-white/5 border border-white/10 text-white/70 text-xs focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)] placeholder:text-white/20"
                onKeyDown={(e) => e.key === 'Enter' && handleSaveNote()}
              />
              <button
                onClick={handleSaveNote}
                className="h-9 px-3 bg-gold/20 text-gold text-xs border border-gold/30 hover:bg-gold/30 transition-colors font-[family-name:var(--font-small)]"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
