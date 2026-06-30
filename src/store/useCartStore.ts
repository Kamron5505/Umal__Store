import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product, ProductColor, ProductSize } from '@/types'

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, color: ProductColor, size: ProductSize, quantity?: number) => void
  removeItem: (productId: string, color: string, size: string) => void
  updateQuantity: (productId: string, color: string, size: string, quantity: number) => void
  clearCart: () => void
  itemCount: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, color, size, quantity = 1) => {
        const items = get().items
        const existingItem = items.find(
          (item) =>
            item.product.id === product.id &&
            item.color.hex === color.hex &&
            item.size === size
        )

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.product.id === product.id &&
              item.color.hex === color.hex &&
              item.size === size
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          })
        } else {
          set({ items: [...items, { product, quantity, color, size }] })
        }
      },
      removeItem: (productId, color, size) => {
        set({
          items: get().items.filter(
            (item) =>
              !(item.product.id === productId && item.color.hex === color && item.size === size)
          ),
        })
      },
      updateQuantity: (productId, color, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, color, size)
          return
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId && item.color.hex === color && item.size === size
              ? { ...item, quantity }
              : item
          ),
        })
      },
      clearCart: () => set({ items: [] }),
      itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    { name: 'umal-cart' }
  )
)
