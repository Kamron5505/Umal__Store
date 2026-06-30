import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Trash2, MessageCircle, ArrowLeft, Minus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/store/useCartStore'
import { useAdminStore } from '@/store/useAdminStore'
import { formatPrice } from '@/lib/format'

export function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, itemCount, clearCart } = useCartStore()
  const { addOrder } = useAdminStore()
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')

  const handleOrderAll = () => {
    const message = encodeURIComponent(
      `Salom! Men buyurtma bermoqchiman:\n\n` +
      items.map(
        (item) =>
          `• ${item.product.name} x${item.quantity} — ${formatPrice(item.product.price * item.quantity)}\n` +
          `  Rang: ${item.color.name}, O'lcham: ${item.size}`
      ).join('\n') +
      `\n\nJami: ${formatPrice(totalPrice())}`
    )
    window.open(`https://t.me/umal_store_admin?text=${message}`, '_blank')

    // Save order to admin store with customer info
    addOrder(items, customerName || 'Mijoz', customerPhone || 'Telegram orqali')
    clearCart()
    toast.success('Buyurtmangiz qabul qilindi! Admin panelda ko\'rishingiz mumkin.')
  }

  return (
    <>
      <SEOHead title="Savatcha" />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <SectionHeading
            title="Savatcha"
            subtitle={`${itemCount()} ta mahsulot`}
          />

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag size={48} className="mx-auto text-border mb-4" />
              <h3 className="text-xl font-[family-name:var(--font-heading)] text-text mb-2">
                Savatchangiz bo'sh
              </h3>
              <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] mb-6">
                Boshlash uchun mahsulot qo'shing.
              </p>
              <Link to="/catalog">
                <Button variant="gold">
                  <ArrowLeft size={16} />
                  Katalogga O'tish
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.color.hex}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex gap-4 bg-white border border-border/60 p-4"
                  >
                    {/* Image */}
                    <div className="w-20 h-28 sm:w-24 sm:h-32 shrink-0 bg-secondary-bg overflow-hidden">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 min-h-[112px] sm:min-h-0">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="text-sm font-medium text-text hover:text-gold transition-colors font-[family-name:var(--font-body)]"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-text-secondary mt-1 font-[family-name:var(--font-small)]">
                        {item.color.name} · O'lcham {item.size}
                      </p>
                      <p className="text-base font-bold font-[family-name:var(--font-heading)] text-text mt-2">
                        {formatPrice(item.product.price)}
                      </p>

                      <div className="flex items-center gap-3 sm:gap-4 mt-3">
                        <div className="inline-flex items-center border border-border">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.color.hex,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="h-8 w-8 flex items-center justify-center text-text hover:bg-secondary-bg transition-colors"
                            aria-label="Kamaytirish"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="h-8 min-w-[2.5rem] flex items-center justify-center text-xs font-medium font-[family-name:var(--font-body)] border-x border-border">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.color.hex,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="h-8 w-8 flex items-center justify-center text-text hover:bg-secondary-bg transition-colors"
                            aria-label="Ko'paytirish"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id, item.color.hex, item.size)}
                          className="text-text-secondary hover:text-red-400 transition-colors"
                          aria-label="Olib tashlash"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="bg-secondary-bg p-6 lg:sticky lg:top-32">
                  <h3 className="text-sm font-semibold text-text font-[family-name:var(--font-body)] mb-4">
                    Buyurtma Xulosasi
                  </h3>
                  <div className="space-y-3 text-sm text-text-secondary font-[family-name:var(--font-body)]">
                    <div className="flex justify-between">
                      <span>Oraliq jami ({itemCount()} ta mahsulot)</span>
                      <span className="text-text font-medium">{formatPrice(totalPrice())}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yetkazib berish</span>
                      <span className="text-success">Bepul</span>
                    </div>
                  </div>
                  {/* Customer info */}
                  <div className="space-y-3 mb-6">
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full h-10 px-3 bg-white border border-border/60 text-sm text-text focus:outline-none focus:border-gold transition-colors font-[family-name:var(--font-body)] placeholder:text-text-muted"
                    />
                    <input
                      type="tel"
                      placeholder="Telefon raqamingiz"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full h-10 px-3 bg-white border border-border/60 text-sm text-text focus:outline-none focus:border-gold transition-colors font-[family-name:var(--font-body)] placeholder:text-text-muted"
                    />
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-base mb-6">
                      <span className="text-text font-semibold">Jami</span>
                      <span className="text-text font-bold font-[family-name:var(--font-heading)]">
                        {formatPrice(totalPrice())}
                      </span>
                    </div>
                    <Button
                      variant="gold"
                      size="lg"
                      fullWidth
                      onClick={handleOrderAll}
                    >
                      <MessageCircle size={16} />
                      Telegram orqali Buyurtma Berish
                    </Button>
                    <p className="text-xs text-text-secondary text-center mt-3 font-[family-name:var(--font-small)]">
                      O'zbekiston bo'ylab bepul yetkazib berish
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
