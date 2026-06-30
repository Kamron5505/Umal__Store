import { motion } from 'framer-motion'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { SITE } from '@/constants'
import { Button } from '@/components/ui/Button'

export function TelegramCTA() {
  return (
    <section className="py-20 md:py-24 bg-secondary-bg/30 relative overflow-hidden">
      {/* Subtle Italian pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)',
        backgroundSize: '30px 30px'
      }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 bg-gold/8 flex items-center justify-center mx-auto mb-7 border border-gold/20">
            <MessageCircle size={26} className="text-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-heading-alt)] text-text mb-4 font-light italic">
            Tanlashda Yordam Kerakmi?
          </h2>
          <p className="text-text-secondary font-[family-name:var(--font-body)] leading-relaxed mb-10 max-w-lg mx-auto text-[15px]">
            Jamoamiz o'lcham tanlash, uslub bo'yicha maslahat va kollektsiyalarimiz haqidagi barcha savollaringizga javob berishga tayyor.
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-[1px] bg-gold/40" />
            <a
              href={SITE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold" size="lg" className="tracking-wider uppercase text-xs px-10">
                <MessageCircle size={17} />
                Telegram'da Bog'lanish <ArrowRight size={15} />
              </Button>
            </a>
            <div className="w-8 h-[1px] bg-gold/40" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
