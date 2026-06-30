import { Link } from 'react-router-dom'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'

export function NewArrivals() {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4)

  return (
    <section className="section-padding bg-italian-gradient">
      <div className="container-luxury">
        <SectionHeading
          title="Yangi Kelganlar"
          subtitle="2025 Bahor Kollektsiyasi"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7 mb-10">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center">
          <div className="pattern-divider max-w-xs mx-auto mb-8" />
          <Link to="/catalog?filter=new">
            <Button variant="outline" size="lg" className="tracking-[0.15em] uppercase text-xs">
              Barcha Yangilarni Ko'rish <ArrowRight size={15} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
