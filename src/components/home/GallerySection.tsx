import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'

const GALLERY_ITEMS = [
  { id: 1, label: 'Mukammal Uslub', italian: 'Zamonaviy klassika' },
  { id: 2, label: 'Zamonaviy Klassika', italian: 'An\'ana va innovatsiya' },
  { id: 3, label: 'Hashamatli Detallar', italian: 'Yuqori sifatli tikuvchilik' },
  { id: 4, label: 'Abadiy Dizayn', italian: 'Vaqt sinovidan o\'tgan' },
  { id: 5, label: 'Nafis Did', italian: 'Tanlagan janoblar uchun' },
  { id: 6, label: 'UMAL Uslubi', italian: 'Premium sifat' },
]

export function GallerySection() {
  return (
    <section className="section-padding bg-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container-luxury relative z-10">
        <SectionHeading
          title="Uslub Ilhomi"
          subtitle="Instagram'da kuzating"
          light
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="relative aspect-square overflow-hidden bg-white/[0.03] group cursor-pointer border border-white/[0.06] hover:border-gold/20 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
              <div className="absolute top-0 right-0 w-8 h-[1px] bg-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 right-0 w-[1px] h-8 bg-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm text-white/90 font-[family-name:var(--font-heading-alt)] font-light italic">
                  {item.label}
                </p>
                <p className="text-[10px] text-gold-light/60 mt-1 tracking-wider uppercase font-[family-name:var(--font-small)]">
                  {item.italian}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
