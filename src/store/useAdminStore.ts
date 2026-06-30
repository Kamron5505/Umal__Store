import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PRODUCTS } from '@/data/products'
import type { Order, OrderStatus, Product, CartItem } from '@/types'

const ADMIN_PASSWORD = '12345'

interface AdminStore {
  isAuthenticated: boolean
  orders: Order[]
  customProducts: Product[]
  deletedProductIds: string[]

  login: (password: string) => boolean
  logout: () => void

  addOrder: (items: CartItem[], customerName: string, customerPhone: string) => Order
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  updateOrderNote: (orderId: string, note: string) => void
  deleteOrder: (orderId: string) => void
  getOrderById: (orderId: string) => Order | undefined

  addProduct: (product: Product) => void
  updateProduct: (productId: string, updates: Partial<Product>) => void
  deleteProduct: (productId: string) => void
  deleteAllProducts: () => void
  restoreProduct: (productId: string) => void
  getProductById: (productId: string) => Product | undefined
  getAllProducts: () => Product[]
  isProductDeleted: (productId: string) => boolean
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      orders: [],
      customProducts: [],
      deletedProductIds: [],

      login: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => {
        set({ isAuthenticated: false })
      },

      addOrder: (items, customerName, customerPhone) => {
        const newOrder: Order = {
          id: `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
          items,
          customerName,
          customerPhone,
          totalPrice: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
          status: 'pending',
          createdAt: new Date().toISOString(),
        }
        set({ orders: [newOrder, ...get().orders] })
        return newOrder
      },

      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
          ),
        })
      },

      updateOrderNote: (orderId, note) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, note } : o
          ),
        })
      },

      deleteOrder: (orderId) => {
        set({ orders: get().orders.filter((o) => o.id !== orderId) })
      },

      getOrderById: (orderId) => {
        return get().orders.find((o) => o.id === orderId)
      },

      addProduct: (product) => {
        set({ customProducts: [...get().customProducts, product] })
      },

      updateProduct: (productId, updates) => {
        set({
          customProducts: get().customProducts.map((p) =>
            p.id === productId ? { ...p, ...updates } : p
          ),
        })
      },

      deleteProduct: (productId) => {
        set({
          customProducts: get().customProducts.filter((p) => p.id !== productId),
          deletedProductIds: [...get().deletedProductIds.filter((id) => id !== productId), productId],
        })
      },

      deleteAllProducts: () => {
        const { customProducts } = get()
        const allIds = [
          ...customProducts.map(p => p.id),
          ...PRODUCTS.map(p => p.id),
        ]
        set({
          customProducts: [],
          deletedProductIds: [...new Set([...get().deletedProductIds, ...allIds])],
        })
      },

      restoreProduct: (productId) => {
        set({
          deletedProductIds: get().deletedProductIds.filter((id) => id !== productId),
        })
      },

      getProductById: (productId) => {
        return get().customProducts.find((p) => p.id === productId)
      },

      getAllProducts: () => {
        return get().customProducts
      },

      isProductDeleted: (productId) => {
        return get().deletedProductIds.includes(productId)
      },
    }),
    { name: 'umal-admin' }
  )
)
