import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'

export function AllProducts() {
  const displayProducts = PRODUCTS.slice(0, 8)

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <SectionHeading
          title="Barcha Mahsulotlar"
          subtitle="Eng yaxshi tanlov"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7 mb-10">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center">
          <div className="pattern-divider max-w-xs mx-auto mb-8" />
          <Link to="/catalog">
            <Button variant="outline" size="lg" className="tracking-[0.15em] uppercase text-xs">
              Barcha Mahsulotlarni Ko'rish <ArrowRight size={15} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
