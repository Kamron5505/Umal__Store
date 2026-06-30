import { motion } from 'framer-motion'
import { Shield, Tag, Truck, MessageCircle, Star, RefreshCw } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

const FEATURES = [
  { icon: Shield, title: 'Premium Sifat', description: "Eng yaxshi materiallar va mukammal tikuvchilik. Har bir mahsulot sifat nazoratidan o'tadi." },
  { icon: Tag, title: "Qulay Narxlar", description: "Premium sifatni eng yaxshi narxlarda taklif qilamiz. Hech qanday ortiqcha to'lovlarsiz." },
  { icon: Truck, title: "O'zbekiston Bo'ylab Yetkazish", description: "5–12 kun ichida istalgan hududga tez va ishonchli yetkazib berish. Bepul yetkazish!" },
  { icon: MessageCircle, title: "24/7 Qo'llab-quvvatlash", description: "Telegram orqali kecha-yu kunduz yordam. Savollaringizga tez javob oling." },
  { icon: Star, title: 'Mukammal Moslik', description: "O'lcham jadvallari va mutaxassislarimiz yordamida mukammal o'lchamni toping." },
  { icon: RefreshCw, title: '14 Kun Qaytarish', description: "Mahsulot sizga mos kelmasa, 14 kun ichida bepul qaytarishingiz mumkin." },
]

export function BenefitsSection() {
  return (
    <section className="section-padding bg-secondary-bg/30">
      <div className="container-luxury">
        <SectionHeading
          title="Nega Aynan UMAL?"
          subtitle="Bizning afzalliklarimiz"
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white border border-border/60 p-6 md:p-8 text-center group hover:border-gold/30 transition-colors duration-300"
            >
              <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <feature.icon size={24} className="text-gold" />
              </div>
              <h3 className="text-base font-semibold text-text mb-2 font-[family-name:var(--font-body)]">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
