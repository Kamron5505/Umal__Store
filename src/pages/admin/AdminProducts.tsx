import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit3, Trash2, Package, Search } from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'
import { PRODUCTS } from '@/data/products'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'
import type { ProductCategory } from '@/types'

const CATEGORIES: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Barchasi' },
  { value: 'suits', label: 'Kostyumlar' },
  { value: 'shirts', label: "Ko'ylaklar" },
  { value: 'trousers', label: 'Shimlar' },
  { value: 'outerwear', label: 'Paltolar' },
  { value: 'knitwear', label: 'Trikotaj' },
  { value: 'shoes', label: 'Poyabzallar' },
  { value: 'accessories', label: 'Aksessuarlar' },
]

export function AdminProducts() {
  const { customProducts, deleteProduct, deleteAllProducts, isProductDeleted } = useAdminStore()
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Custom products override default ones; filter out deleted products
  const mergedProducts = PRODUCTS.map(
    (p) => customProducts.find((cp) => cp.id === p.id) || p
  ).filter((p) => !isProductDeleted(p.id))
  const extraCustom = customProducts.filter(
    (cp) => !PRODUCTS.find((p) => p.id === cp.id) && !isProductDeleted(cp.id)
  )
  const displayProducts = [...mergedProducts, ...extraCustom]

  const filteredProducts = displayProducts.filter((p) => {
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
    }
    return true
  })

  const isCustomProduct = (id: string) => customProducts.some((cp) => cp.id === id)

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
            Mahsulotlar
          </h1>
          <p className="text-xs text-white/30 mt-1 font-[family-name:var(--font-small)]">
            {displayProducts.length} ta mahsulot
          </p>
        </div>
        <div className="flex items-center gap-3">
          {displayProducts.length > 0 && (
            <button
              onClick={() => {
                if (confirm(`Barcha ${displayProducts.length} ta mahsulotni o'chirishni tasdiqlaysizmi?\n\nBu amalni ortga qaytarib bo'lmaydi!`)) {
                  deleteAllProducts()
                }
              }}
              className="h-10 px-4 border border-red-400/30 text-red-400/70 text-[10px] tracking-wider uppercase flex items-center gap-2 hover:border-red-400 hover:text-red-400 transition-colors font-[family-name:var(--font-small)]"
            >
              <Trash2 size={13} />
              Hammasini o'chirish
            </button>
          )}
          <Link
            to="/admin/products/new"
            className="h-10 px-5 bg-gold text-white text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-gold-hover transition-colors font-[family-name:var(--font-small)]"
          >
            <Plus size={14} />
            Yangi mahsulot
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategoryFilter(c.value)}
              className={cn(
                'px-4 py-2 text-[11px] uppercase tracking-wider border transition-colors font-[family-name:var(--font-small)]',
                categoryFilter === c.value
                  ? 'bg-gold text-white border-gold'
                  : 'border-white/10 text-white/40 hover:text-white/70 hover:border-white/30'
              )}
            >
              {c.label}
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

      {/* Products table */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 border border-white/5">
          <Package size={40} className="mx-auto text-white/10 mb-4" />
          <p className="text-sm text-white/20 font-[family-name:var(--font-body)]">Mahsulotlar yo'q</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-3 px-3 text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">Mahsulot</th>
                <th className="text-left py-3 px-3 text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">Kategoriya</th>
                <th className="text-left py-3 px-3 text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">Narx</th>
                <th className="text-left py-3 px-3 text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">Chegirma</th>
                <th className="text-right py-3 px-3 text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)]">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.02 }}
                  className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-12 shrink-0 object-cover"
                        loading="lazy"
                      />
                      <div>
                        <p className="text-sm text-white/80 font-[family-name:var(--font-body)]">{product.name}</p>
                        <p className="text-[10px] text-white/20 font-[family-name:var(--font-small)]">
                          ID: {product.id}
                          {isCustomProduct(product.id) && (
                            <span className="text-gold/60 ml-2">● Qo'shilgan</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-white/40 font-[family-name:var(--font-small)]">{product.category}</td>
                  <td className="py-3 px-3">
                    <span className="text-sm text-gold font-[family-name:var(--font-heading-alt)] font-light">
                      {formatPrice(product.price)}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-white/30 font-[family-name:var(--font-small)]">
                    {product.originalPrice ? `-${Math.round((1 - product.price / product.originalPrice) * 100)}%` : '—'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        className="h-8 w-8 flex items-center justify-center text-white/30 hover:text-gold transition-colors"
                      >
                        <Edit3 size={13} />
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm(`Mahsulotni o'chirishni tasdiqlaysizmi?\n\n${product.name}`)) {
                            deleteProduct(product.id)
                          }
                        }}
                        className="h-8 w-8 flex items-center justify-center text-white/20 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
