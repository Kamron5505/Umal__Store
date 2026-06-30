import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '@/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FeaturedCollections() {
  const featured = CATEGORIES.slice(0, 4)

  return (
    <section className="section-padding bg-secondary-bg/40">
      <div className="container-luxury">
        <SectionHeading
          title="Kollektsiyalar"
          subtitle="Siz uchun tanlangan"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {featured.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`relative group overflow-hidden ${
                index === 0 ? 'md:row-span-2' : ''
              } ${index === 0 ? 'md:col-span-1' : ''} ${
                index >= 2 ? 'md:col-span-1' : ''
              }`}
              style={{ minHeight: index === 0 ? '580px' : '270px' }}
            >
              {/* Italian luxury background */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-charcoal to-dark"
              />
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />

              {/* Gold accent line */}
              <div className="absolute top-0 left-0 w-12 h-[2px] bg-gold z-10" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 z-10">
                <span className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-[family-name:var(--font-small)]">
                  {cat.count} ta Mahsulot
                </span>
                <h3 className="text-2xl md:text-3xl font-[family-name:var(--font-heading-alt)] text-white mt-2 mb-1 font-light italic">
                  {cat.label}
                </h3>
                <p className="text-xs text-gold-light/60 font-[family-name:var(--font-small)] mb-4 tracking-wide">
                  {cat.italian || ''}
                </p>
                <Link
                  to={`/catalog?category=${cat.id}`}
                  className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-gold-light transition-colors duration-300 font-[family-name:var(--font-body)] tracking-wider uppercase group/link"
                >
                  Ko'rish
                  <ArrowRight size={13} className="group-hover/link:translate-x-1.5 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
