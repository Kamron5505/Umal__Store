import { motion } from 'framer-motion'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Statistics } from '@/components/home/Statistics'
import { BENEFITS } from '@/constants'
import { Shield, Tag, Truck, MessageCircle } from 'lucide-react'
import banner from '../assets/Umal-store__logo.jpg'

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={24} />,
  Tag: <Tag size={24} />,
  Truck: <Truck size={24} />,
  MessageCircle: <MessageCircle size={24} />,
}

export function AboutPage() {
  return (
    <>
      <SEOHead title="Biz Haqimizda" description="UMAL STORE haqida — O'zbekistonda premium erkaklar modasi." />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-dark via-dark-secondary to-dark overflow-hidden p-8 md:p-12 flex items-center justify-center">
                <div className="w-full h-full bg-white/5 backdrop-blur-sm border border-gold/10 flex items-center justify-center p-6">
                  <img
                    src={banner}
                    alt="UMAL STORE — Premium erkaklar modasi"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-gold/10 border border-gold/20 flex items-center justify-center">
                <span className="text-3xl font-[family-name:var(--font-heading)] text-gold font-bold">7+</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <SectionHeading title="Bizning Hikoyamiz" subtitle="UMAL STORE haqida" />
              <div className="space-y-4 text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
                <p>
                  UMAL STORE oddiy bir g'oya bilan tug'ilgan: O'zbekistonga premium erkaklar modasini
                  haddan tashqari qimmat narxlarsiz olib kelish. Biz Xitoyning eng yaxshi ishlab chiqaruvchilaridan
                  to'g'ridan-to'g'ri manba qilamiz, faqat sifat, dizayn va mahorat bo'yicha eng yuqori
                  standartlarimizga javob beradigan mahsulotlarni tanlaymiz.
                </p>
                <p>
                  Kollektsiyamizdagi har bir buyum moda mutaxassislari jamoamiz tomonidan sinchkovlik bilan
                  tanlanadi. Biz fabrikalarga boramiz, materiallarni tekshiramiz va har bir tikuv
                  uslub va sifatni qadrlaydigan zamonaviy janobning kutganlariga javob berishiga ishonch hosil qilamiz.
                </p>
                <p>
                  UMAL nomi — <strong>U</strong>nique (Noyob), <strong>M</strong>odern (Zamonaviy),
                  <strong> A</strong>uthentic (Haqiqiy) va <strong>L</strong>uxurious (Hashamatli) so'zlarining
                  ifodasidir. Biz shunchaki do'kon emas — biz sizning yanada nafis uslubga yo'lboshchingizmiz.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {BENEFITS.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold">{iconMap[benefit.icon]}</span>
                </div>
                <h3 className="text-base font-semibold text-text mb-2 font-[family-name:var(--font-body)]">
                  {benefit.title}
                </h3>
                <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Statistics />
    </>
  )
}
