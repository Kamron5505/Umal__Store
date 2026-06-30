import { motion } from 'framer-motion'
import { Truck, Clock, MapPin, Shield, MessageCircle, CheckCircle } from 'lucide-react'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE } from '@/constants'
import { Button } from '@/components/ui/Button'

const deliverySteps = [
  { icon: MessageCircle, title: '1. Buyurtma Bering', description: 'Telegram orqali bog\'laning yoki veb-saytimizdagi buyurtma formasidan foydalaning.' },
  { icon: CheckCircle, title: '2. Tasdiqlash', description: 'Menejerimiz buyurtmangizni tasdiqlaydi, mavjudligini tekshiradi va tafsilotlarni kelishadi.' },
  { icon: Truck, title: '3. Qayta Ishlash', description: 'Buyurtmangizni ehtiyotkorlik bilan qadoqlaymiz va logistika hamkorimizga topshiramiz.' },
  { icon: MapPin, title: '4. Yetkazib Berish', description: 'Buyurtmangiz 5–12 kun ichida O\'zbekiston bo\'ylab manzilingizga yetkaziladi.' },
]

const regions = [
  'Toshkent', 'Samarqand', 'Buxoro', "Farg'ona", 'Andijon', 'Namangan',
  'Nukus', 'Qarshi', 'Jizzax', 'Urganch', 'Termiz', 'Navoiy',
  'Guliston', 'Xiva', "Marg'ilon", "Qo'qon", 'Denov', 'Chirchiq',
]

export function DeliveryPage() {
  return (
    <>
      <SEOHead title="Yetkazib Berish" description="UMAL STORE yetkazib berish ma'lumotlari — O'zbekiston bo'ylab tez yetkazish." />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <SectionHeading title="Yetkazib Berish" subtitle="Tez va ishonchli" center />

          <div className="max-w-3xl mx-auto mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {deliverySteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 bg-white border border-border/60 p-6"
                >
                  <div className="shrink-0 w-12 h-12 bg-gold/10 flex items-center justify-center">
                    <step.icon size={22} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text mb-1 font-[family-name:var(--font-body)]">{step.title}</h3>
                    <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Clock, title: 'Yetkazib Berish Mudati', value: SITE.deliveryTime },
              { icon: MapPin, title: 'Qamrov', value: "O'zbekiston bo'ylab" },
              { icon: Shield, title: 'Sifat Kafolati', value: "100% qoniqish yoki qaytarish" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-secondary-bg"
              >
                <item.icon size={28} className="text-gold mx-auto mb-4" />
                <h3 className="text-sm font-semibold text-text mb-1 font-[family-name:var(--font-body)]">{item.title}</h3>
                <p className="text-lg font-[family-name:var(--font-heading)] text-gold">{item.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Coverage map */}
          <div className="bg-white border border-border/60 p-8 mb-16">
            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text mb-6">Yetkazib Beriladigan Hududlar</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {regions.map((region) => (
                <div key={region} className="text-sm text-text-secondary font-[family-name:var(--font-body)] py-1">
                  {region}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-text-secondary font-[family-name:var(--font-body)] mb-6">
              Yetkazib berish haqida savollaringiz bormi? Telegram orqali bog'laninig.
            </p>
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg">
                <MessageCircle size={18} />
                Telegram'da Bog'lanish
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
