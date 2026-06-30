import { Link } from 'react-router-dom'
import { Heart, ArrowLeft } from 'lucide-react'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { Button } from '@/components/ui/Button'

export function FavoritesPage() {
  const { favoriteIds } = useFavoritesStore()
  const favoriteProducts = PRODUCTS.filter((p) => favoriteIds.includes(p.id))

  return (
    <>
      <SEOHead title="Sevimlilar" />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <SectionHeading
            title="Sevimlilar"
            subtitle={`${favoriteProducts.length} ta saqlangan`}
          />

          {favoriteProducts.length === 0 ? (
            <div className="text-center py-20">
              <Heart size={48} className="mx-auto text-border mb-4" />
              <h3 className="text-xl font-[family-name:var(--font-heading)] text-text mb-2">
                Hozircha sevimlilar yo'q
              </h3>
              <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] mb-6">
                Mahsulotlarni ko'rib chiqing va yoqtirganlaringizni saqlang.
              </p>
              <Link to="/catalog">
                <Button variant="gold">
                  <ArrowLeft size={16} />
                  Katalogga O'tish
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {favoriteProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
