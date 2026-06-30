import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BENEFITS } from '@/constants'
import { Shield, Tag, Truck, MessageCircle } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={22} />,
  Tag: <Tag size={22} />,
  Truck: <Truck size={22} />,
  MessageCircle: <MessageCircle size={22} />,
}

export function AboutBrand() {
  return (
    <section className="section-padding bg-italian-gradient">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-charcoal to-dark relative overflow-hidden">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-[0.05]" style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
                backgroundSize: '30px 30px'
              }} />
              {/* Italian gold corner accent */}
              <div className="absolute top-0 right-0 w-16 h-[2px] bg-gold/40" />
              <div className="absolute top-0 right-0 w-[2px] h-16 bg-gold/40" />
            </div>
            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-gold/10 border border-gold/20 flex items-center justify-center backdrop-blur-sm">
              <span className="text-3xl font-[family-name:var(--font-heading-alt)] text-gold font-light italic">25+</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <SectionHeading
              title="UMAL Standarti"
              subtitle="Biz haqimizda"
            />
            <p className="text-text-secondary font-[family-name:var(--font-body)] leading-relaxed mb-10 text-[15px]">
              UMAL - bu hashamatli kiyimlar hamma uchun ochiq bo'lishi kerak degan oddiy g'oya bilan tug'ilgan. 
              Biz Xitoyning eng yaxshi ishlab chiqaruvchilaridan premium erkaklar modasini O'zbekistonga olib kelamiz — 
              eng yaxshi materiallar, mukammal tikuvchilik va vaqt sinovidan o'tgan dizaynlar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {BENEFITS.map((benefit) => (
                <div key={benefit.title} className="flex gap-5">
                  <div className="shrink-0 w-12 h-12 bg-gold/8 flex items-center justify-center border border-gold/20">
                    <span className="text-gold">{iconMap[benefit.icon]}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-text font-[family-name:var(--font-body)] uppercase tracking-wider">
                      {benefit.title}
                    </h4>
                    <p className="text-xs text-text-secondary mt-1.5 font-[family-name:var(--font-small)] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
