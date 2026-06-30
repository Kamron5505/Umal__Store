import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FAQ_DATA, SITE } from '@/constants'
import { Button } from '@/components/ui/Button'

export function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id)

  return (
    <>
      <SEOHead title="FAQ" description="UMAL STORE buyurtma, yetkazib berish va qaytarish haqida tez-tez so'raladigan savollar." />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <SectionHeading title="Tez-tez So'raladigan Savollar" subtitle="Bilishingiz kerak bo'lgan hamma narsa" center />

          <div className="max-w-2xl mx-auto">
            {FAQ_DATA.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="border-b border-border last:border-b-0"
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between py-5 text-left transition-colors hover:text-gold"
                >
                  <span className="text-sm font-medium text-text font-[family-name:var(--font-body)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className={cn(
                      'shrink-0 transition-transform duration-300 text-text-secondary',
                      openId === faq.id && 'rotate-180'
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-text-secondary font-[family-name:var(--font-body)] mb-4">
              Hali ham savollaringiz bormi? Biz yordam berishga tayyormiz.
            </p>
            <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg">
                <MessageCircle size={18} />
                Telegram'da So'rash
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
