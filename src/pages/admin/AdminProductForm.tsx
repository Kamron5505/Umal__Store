import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Save } from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'
import { PRODUCTS } from '@/data/products'
import type { Product, ProductCategory, ProductColor, ProductSize } from '@/types'
import { cn } from '@/lib/utils'

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: 'suits', label: 'Kostyumlar' },
  { value: 'shirts', label: "Ko'ylaklar" },
  { value: 'trousers', label: 'Shimlar' },
  { value: 'outerwear', label: 'Paltolar' },
  { value: 'knitwear', label: 'Trikotaj' },
  { value: 'shoes', label: 'Poyabzallar' },
  { value: 'accessories', label: 'Aksessuarlar' },
]

const SIZE_OPTIONS: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '39', '40', '41', '42', '43', '44']

interface ProductFormData {
  name: string
  description: string
  price: string
  originalPrice: string
  category: ProductCategory
  images: string
  colors: string
  sizes: ProductSize[]
  materials: string
  isNew: boolean
  isBestSeller: boolean
}

const emptyForm: ProductFormData = {
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  category: 'suits',
  images: '',
  colors: '',
  sizes: ['M', 'L', 'XL'],
  materials: '',
  isNew: true,
  isBestSeller: false,
}

export function AdminProductForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addProduct, updateProduct, getProductById } = useAdminStore()
  const [form, setForm] = useState<ProductFormData>(emptyForm)

  const isEditing = !!id

  useEffect(() => {
    if (id) {
      const existing = getProductById(id) || PRODUCTS.find((p) => p.id === id)
      if (existing) {
        setForm({
          name: existing.name,
          description: existing.description,
          price: existing.price.toString(),
          originalPrice: existing.originalPrice?.toString() || '',
          category: existing.category,
          images: existing.images.join(', '),
          colors: existing.colors.map((c) => `${c.name}|${c.hex}`).join(', '),
          sizes: [...existing.sizes],
          materials: existing.materials.join(', '),
          isNew: existing.isNew,
          isBestSeller: existing.isBestSeller,
        })
      }
    }
  }, [id])

  const updateField = <K extends keyof ProductFormData>(
    field: K,
    value: ProductFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const toggleSize = (size: ProductSize) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const colors: ProductColor[] = form.colors
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const [name, hex] = s.split('|')
        return { name: name?.trim() || 'Color', hex: hex?.trim() || '#000000' }
      })

    const images = form.images
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (images.length === 0) images.push('https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&h=800&fit=crop&auto=format')

    const productData: Product = {
      id: id || `custom-${Date.now()}`,
      name: form.name,
      slug: (form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now()),
      description: form.description,
      price: parseInt(form.price) || 0,
      originalPrice: parseInt(form.originalPrice) || undefined,
      images,
      category: form.category,
      colors,
      sizes: form.sizes,
      materials: form.materials.split(',').map((s) => s.trim()).filter(Boolean),
      isNew: form.isNew,
      isBestSeller: form.isBestSeller,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }

    if (isEditing && id) {
      updateProduct(id, productData)
    } else {
      addProduct(productData)
    }

    navigate('/admin/products')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-gold transition-colors font-[family-name:var(--font-small)] uppercase tracking-wider"
      >
        <ArrowLeft size={12} />
        Mahsulotlarga qaytish
      </Link>

      <div>
        <h1 className="text-xl md:text-2xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
          {isEditing ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo\'shish'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
            Mahsulot nomi *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
            required
            placeholder="Mahsulot nomini kiriting"
          />
        </div>

        {/* Description */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
            Tavsif *
          </label>
          <textarea
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)] resize-none"
            required
            placeholder="Mahsulot tavsifi"
          />
        </div>

        {/* Price & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-white/5 p-5 bg-[#111]">
            <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
              Narxi (UZS) *
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => updateField('price', e.target.value)}
              className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
              required
              min="0"
              placeholder="Masalan: 500000"
            />
          </div>

          <div className="border border-white/5 p-5 bg-[#111]">
            <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
              Chegirma narxi (UZS)
            </label>
            <input
              type="number"
              value={form.originalPrice}
              onChange={(e) => updateField('originalPrice', e.target.value)}
              className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
              min="0"
              placeholder="Eski narx (agar bo'lsa)"
            />
          </div>
        </div>

        {/* Category */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-3">
            Kategoriya *
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => updateField('category', cat.value)}
                className={cn(
                  'px-4 py-2 text-xs border transition-colors font-[family-name:var(--font-body)]',
                  form.category === cat.value
                    ? 'bg-gold text-white border-gold'
                    : 'border-white/10 text-white/40 hover:text-white/70'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
            Rasm URL'lar (vergul bilan ajrating)
          </label>
          <input
            type="text"
            value={form.images}
            onChange={(e) => updateField('images', e.target.value)}
            className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
            placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
          />
        </div>

        {/* Colors */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
            Ranglar (format: Rang|#hex, vergul bilan)
          </label>
          <input
            type="text"
            value={form.colors}
            onChange={(e) => updateField('colors', e.target.value)}
            className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
            placeholder="Qora|#000000, Oq|#FFFFFF, Ko'k|#1B2A4A"
          />
        </div>

        {/* Sizes */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-3">
            O'lchamlar
          </label>
          <div className="flex flex-wrap gap-2">
            {SIZE_OPTIONS.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={cn(
                  'h-9 w-9 text-xs border transition-colors font-[family-name:var(--font-body)]',
                  form.sizes.includes(size)
                    ? 'bg-gold text-white border-gold'
                    : 'border-white/10 text-white/40 hover:text-white/70'
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Materials */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <label className="block text-[10px] uppercase tracking-wider text-white/30 font-[family-name:var(--font-small)] mb-2">
            Materiallar (vergul bilan)
          </label>
          <input
            type="text"
            value={form.materials}
            onChange={(e) => updateField('materials', e.target.value)}
            className="w-full h-10 px-4 bg-white/5 border border-white/10 text-white/80 text-sm focus:outline-none focus:border-gold/30 font-[family-name:var(--font-body)]"
            placeholder="100% Paxta, 100% Jun"
          />
        </div>

        {/* Toggles */}
        <div className="border border-white/5 p-5 bg-[#111]">
          <div className="flex items-center gap-8">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isNew}
                onChange={(e) => updateField('isNew', e.target.checked)}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-xs text-white/60 font-[family-name:var(--font-body)]">Yangi</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isBestSeller}
                onChange={(e) => updateField('isBestSeller', e.target.checked)}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-xs text-white/60 font-[family-name:var(--font-body)]">Eng ko'p sotilgan</span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="h-11 px-8 bg-gold text-white text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-gold-hover transition-colors font-[family-name:var(--font-small)]"
          >
            <Save size={14} />
            {isEditing ? 'Saqlash' : 'Qo\'shish'}
          </button>
        </div>
      </form>
    </div>
  )
}
