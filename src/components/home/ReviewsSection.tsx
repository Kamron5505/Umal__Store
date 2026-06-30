import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { REVIEWS } from '@/data/products'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { SITE } from '@/constants'
import { ArrowRight } from 'lucide-react'

export function ReviewsSection() {
  const displayReviews = REVIEWS.slice(0, 4)

  return (
    <section className="section-padding bg-italian-gradient">
      <div className="container-luxury">
        <SectionHeading
          title="Mijozlar Sharhlari"
          subtitle="Ular nima deyishadi"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mb-10">
          {/* Review screenshot image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-white border border-border-light overflow-hidden card-italian md:row-span-2 max-h-[400px] md:max-h-none"
          >
            <img
              src="https://images.unsplash.com/photo-1579202678706-3adab8f6c4a1?w=600&h=800&fit=crop&auto=format"
              alt="Mijozlar sharhlari"
              className="w-full h-full object-contain md:object-cover"
              loading="lazy"
            />
          </motion.div>

          {displayReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
              className="bg-white border border-border-light p-5 md:p-8 card-italian"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < review.rating ? 'fill-gold text-gold' : 'text-border/50'}
                  />
                ))}
              </div>
              <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed mb-5 line-clamp-3 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border-light/50">
                <div>
                  <p className="text-sm font-medium text-text font-[family-name:var(--font-body)]">
                    {review.name}
                  </p>
                  <p className="text-xs text-text-muted font-[family-name:var(--font-small)]">
                    {review.city}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center space-y-4">
          <div className="pattern-divider max-w-xs mx-auto mb-6" />
          <Link to="/reviews">
            <Button variant="outline" size="lg" className="tracking-[0.15em] uppercase text-xs">
              Barcha Sharhlarni O'qish <ArrowRight size={15} />
            </Button>
          </Link>
          <p className="text-xs text-text-muted font-[family-name:var(--font-small)] tracking-wide">
            Yoki bizning{' '}
            <a
              href={SITE.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline transition-all"
            >
              Telegram sharhlar kanalimizga
            </a>{' '}
            tashrif buyuring
          </p>
        </div>
      </div>
    </section>
  )
}
