import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { formatPrice } from '@/lib/format'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useFavoritesStore()
  const fav = isFavorite(product.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      className="group"
    >
      <div className="relative aspect-[3/4] bg-secondary-bg overflow-hidden mb-4 border border-border-light group-hover:border-gold/20 transition-colors duration-500">
        {/* Product Image — самый нижний слой */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Gradient overlay при наведении */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 z-10" />

        {/* Italian gold corner accent on hover */}
        <div className="absolute top-0 right-0 w-10 h-[1px] bg-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
        <div className="absolute top-0 right-0 w-[1px] h-10 bg-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
          {product.isNew && <Badge variant="new">Yangi</Badge>}
          {product.originalPrice && product.originalPrice > product.price && (
            <Badge variant="sale">Aksiya</Badge>
          )}
          {product.isBestSeller && !product.isNew && (
            <Badge variant="bestseller">Ommabop</Badge>
          )}
        </div>

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            toggleFavorite(product.id)
          }}
          className="absolute top-3 right-3 z-20 h-9 w-9 bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100"
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            size={15}
            className={cn(
              'transition-colors',
              fav ? 'fill-gold text-gold' : 'text-text'
            )}
          />
        </button>

        {/* Ссылка на товар */}
        <Link to={`/product/${product.slug}`} className="absolute inset-0 z-10" />
      </div>

      <div className="space-y-2 px-0.5">
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-text font-[family-name:var(--font-body)] group-hover:text-gold transition-colors line-clamp-1 tracking-wide">
            {product.name}
          </h3>
        </Link>
        <p className="text-[11px] text-text-muted font-[family-name:var(--font-small)] uppercase tracking-wider">
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </p>
        <div className="flex items-center gap-2.5 pt-1">
          <span className="text-base font-light font-[family-name:var(--font-heading-alt)] text-text tracking-wide">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-text-muted line-through font-[family-name:var(--font-heading-alt)] font-light">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
