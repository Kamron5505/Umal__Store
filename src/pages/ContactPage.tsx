import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { SITE } from '@/constants'
import { toast } from 'sonner'

export function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    const text = encodeURIComponent(
      `Salom! Mening ismim ${form.name}. ${form.message ? `\n\n${form.message}` : ''}`
    )
    window.open(`https://t.me/umal_store_admin?text=${text}`, '_blank')
    toast.success('Telegram ochilmoqda...')
  }

  return (
    <>
      <SEOHead title="Aloqa" description="UMAL STORE bilan Telegram yoki aloqa formasi orqali bog'laning." />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          <SectionHeading title="Biz bilan Bog'laning" subtitle="Sizdan xabar olishdan xursandmiz" center />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-lg font-[family-name:var(--font-heading)] text-text mb-6">
                Aloqa Ma'lumotlari
              </h3>
              <div className="space-y-6">
                {[
                  { icon: MessageCircle, label: 'Telegram', value: SITE.telegram, href: SITE.telegramUrl },
                  { icon: Mail, label: 'Email', value: 'info@umalstore.uz', href: 'mailto:info@umalstore.uz' },
                  { icon: MapPin, label: 'Qamrov', value: "O'zbekiston bo'ylab" },
                  { icon: Clock, label: 'Javob Vaqti', value: 'Odatda 1–2 soat ichida' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 bg-gold/10 flex items-center justify-center">
                      <item.icon size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary font-[family-name:var(--font-small)]">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-text hover:text-gold transition-colors font-[family-name:var(--font-body)]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-text font-[family-name:var(--font-body)]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-[family-name:var(--font-heading)] text-text mb-6">
                Xabar Yuborish
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="Ismingiz"
                  placeholder="Ismingizni kiriting"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  label="Telefon Raqam"
                  type="tel"
                  placeholder="+998 XX XXX XX XX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <Textarea
                  label="Xabar"
                  placeholder="Sizga qanday yordam bera olamiz?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <Button type="submit" variant="gold" size="lg" fullWidth>
                  <MessageCircle size={16} />
                  Telegram orqali Yuborish
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
