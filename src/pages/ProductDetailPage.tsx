import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ChevronLeft, Star, Minus, Plus, MessageCircle, Shield, Truck, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCTS } from '@/data/products'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductCard } from '@/components/product/ProductCard'
import { formatPrice } from '@/lib/format'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { SITE } from '@/constants'
import type { ProductColor, ProductSize } from '@/types'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug)
  const { isFavorite, toggleFavorite } = useFavoritesStore()

  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null)
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-[family-name:var(--font-heading)] mb-4">Mahsulot Topilmadi</h1>
          <Link to="/catalog">
            <Button variant="outline">Katalogga Qaytish</Button>
          </Link>
        </div>
      </div>
    )
  }

  const fav = isFavorite(product.id)

  const handleOrder = () => {
    const message = encodeURIComponent(
      `Salom! Men buyurtma bermoqchiman:\n\n` +
      `Mahsulot: ${product.name}\n` +
      `Narxi: ${formatPrice(product.price)}\n` +
      `${selectedColor ? `Rang: ${selectedColor.name}\n` : ''}` +
      `${selectedSize ? `O'lcham: ${selectedSize}\n` : ''}` +
      `Soni: ${quantity}`
    )
    window.open(`https://t.me/umal_store_admin?text=${message}`, '_blank')
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
    <>
      <SEOHead title={product.name} />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          {/* Breadcrumb */}
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-gold transition-colors mb-8 font-[family-name:var(--font-body)]"
          >
            <ChevronLeft size={16} />
            Katalogga Qaytish
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Gallery */}
            <div>
              <div className="relative aspect-[4/5] bg-secondary-bg overflow-hidden mb-4">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Badges */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  {product.isNew && <Badge variant="new">Yangi</Badge>}
                  {product.originalPrice && <Badge variant="sale">Aksiya</Badge>}
                </div>
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 z-10 h-10 w-10 bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  aria-label={fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
                >
                  <Heart
                    size={18}
                    className={fav ? 'fill-gold text-gold' : 'text-text'}
                  />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={cn(
                      'w-20 h-20 shrink-0 bg-secondary-bg border-2 transition-colors overflow-hidden',
                      activeImage === index ? 'border-gold' : 'border-border hover:border-text/30'
                    )}
                  >
                    <img
                      src={product.images[index]}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product info */}
            <div className="lg:sticky lg:top-32 lg:self-start">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs text-text-secondary uppercase tracking-wider font-[family-name:var(--font-small)]">
                  {product.category}
                </span>
                <span className="text-text-secondary">·</span>
                <span className="flex items-center gap-1 text-xs text-text-secondary font-[family-name:var(--font-small)]">
                  <Star size={12} className="fill-gold text-gold" />
                  {product.rating} ({product.reviewCount} ta sharh)
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] text-text mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-text">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-text-secondary line-through font-[family-name:var(--font-heading)]">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <Badge variant="sale">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </Badge>
                  </>
                )}
              </div>

              <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Colors */}
              <div className="mb-6">
                <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-3">
                  Rang: <span className="normal-case text-text-secondary">{selectedColor?.name || 'Tanlang'}</span>
                </h4>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'w-10 h-10 rounded-full border-2 transition-all',
                        selectedColor?.hex === color.hex
                          ? 'border-dark scale-110'
                          : 'border-border hover:border-text/50'
                      )}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                      title={color.name}
                    >
                      <span className="sr-only">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-3">
                  O'lcham: <span className="normal-case text-text-secondary">{selectedSize || 'Tanlang'}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'h-10 px-4 text-sm font-medium border transition-colors font-[family-name:var(--font-body)]',
                        selectedSize === size
                          ? 'bg-dark text-white border-dark'
                          : 'bg-white text-text border-border hover:border-dark'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-3">
                  Soni
                </h4>
                <div className="inline-flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10 flex items-center justify-center text-text hover:bg-secondary-bg transition-colors"
                    aria-label="Kamaytirish"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="h-10 min-w-[3rem] flex items-center justify-center text-sm font-medium font-[family-name:var(--font-body)] border-x border-border">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(99, quantity + 1))}
                    className="h-10 w-10 flex items-center justify-center text-text hover:bg-secondary-bg transition-colors"
                    aria-label="Ko'paytirish"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Order button */}
              <Button
                variant="gold"
                size="xl"
                fullWidth
                onClick={handleOrder}
                className="mb-4"
              >
                <MessageCircle size={18} />
                Telegram orqali Buyurtma Berish
              </Button>
              <p className="text-xs text-text-secondary text-center font-[family-name:var(--font-small)] mb-8">
                Buyurtmani yakunlash uchun Telegram'ga o'tasiz.
              </p>

              {/* Features */}
              <div className="border-t border-border pt-6 space-y-4">
                {[
                  { icon: Truck, text: `O'zbekiston bo'ylab yetkazib berish ${SITE.deliveryTime}` },
                  { icon: Shield, text: 'Premium sifat kafolatlangan' },
                  { icon: RotateCcw, text: '14 kun ichida bepul qaytarish' },
                  { icon: MessageCircle, text: "24/7 Telegram qo'llab-quvvatlash" },
                ].map((feature) => (
                  <div key={feature.text} className="flex items-center gap-3 text-sm text-text-secondary font-[family-name:var(--font-body)]">
                    <feature.icon size={16} className="text-gold shrink-0" />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Materials */}
              <div className="border-t border-border pt-6 mt-6">
                <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-3">
                  Materiallar
                </h4>
                <p className="text-sm text-text-secondary font-[family-name:var(--font-body)]">
                  {product.materials.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <SectionHeading title="To'plamni To'ldiring" subtitle="O'xshash mahsulotlar" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((p, index) => (
                  <ProductCard key={p.id} product={p} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
