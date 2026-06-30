import { motion } from 'framer-motion'
import { Star, MessageCircle } from 'lucide-react'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { REVIEWS } from '@/data/products'
import { SITE } from '@/constants'
import { Button } from '@/components/ui/Button'

export function ReviewsPage() {
  const avgRating = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length

  return (
    <>
      <SEOHead title="Sharhlar" description="UMAL STORE mahsulotlari haqida mijozlarimizning haqiqiy sharhlari." />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          {/* Summary */}
          <div className="text-center mb-12">
            <SectionHeading title="Mijozlar Sharhlari" subtitle="Mijozlarimiz nima deyishadi" center />
            <div className="flex items-center justify-center gap-1 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={i < Math.round(avgRating) ? 'fill-gold text-gold' : 'text-border'}
                />
              ))}
              <span className="ml-2 text-lg font-[family-name:var(--font-heading)] text-text">{avgRating.toFixed(1)}</span>
              <span className="text-sm text-text-secondary font-[family-name:var(--font-small)]">({REVIEWS.length} ta sharh)</span>
            </div>
          </div>

          {/* Reviews grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white border border-border/60 p-6 md:p-8"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < review.rating ? 'fill-gold text-gold' : 'text-border'}
                    />
                  ))}
                </div>
                <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed mb-4">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-text font-[family-name:var(--font-body)]">{review.name}</p>
                    <p className="text-xs text-text-secondary font-[family-name:var(--font-small)]">{review.city} · {review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-text-secondary font-[family-name:var(--font-body)] mb-4">
              O'z fikringizni baham ko'ring yoki Telegram'da ko'proq sharhlarni o'qing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={SITE.reviewsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg">
                  Sharhlar Kanali
                </Button>
              </a>
              <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg">
                  <MessageCircle size={18} />
                  Sharh Qoldirish
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
