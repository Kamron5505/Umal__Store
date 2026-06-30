import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE } from '@/constants'

export function PrivacyPage() {
  return (
    <>
      <SEOHead title="Privacy Policy" />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury max-w-3xl">
          <SectionHeading title="Maxfiylik Siyosati" subtitle="Oxirgi yangilanish: 2025" />

          <div className="space-y-6 text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">1. Biz To'playdigan Ma'lumotlar</h3>
            <p>
              Buyurtma berganingizda yoki {SITE.name} bilan bog'lanishingizda, siz taqdim etgan ma'lumotlarni,
              jumladan ismingiz, telefon raqamingiz, yetkazib berish manzilingiz va buyurtma tafsilotlarini to'playmiz.
              Biz faqat buyurtmalaringizni qayta ishlash va mijozlarni qo'llab-quvvatlash uchun zarur bo'lgan ma'lumotlarni to'playmiz.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">2. Ma'lumotlaringizdan Foydalanish</h3>
            <p>
              Biz sizning ma'lumotlaringizdan faqat buyurtmalarni qayta ishlash, yetkazib berishni tashkil qilish, mijozlarni
              qo'llab-quvvatlash va xizmatlarimizni yaxshilash uchun foydalanamiz. Biz shaxsiy ma'lumotlaringizni uchinchi
              shaxslarga sotmaymiz, ijaraga bermaymiz yoki ulashmaymiz, buyurtmalaringizni bajarish uchun zarur bo'lgan hollar
              bundan mustasno (masalan, logistika hamkorlari).
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">3. Ma'lumotlarni Himoya Qilish</h3>
            <p>
              Shaxsiy ma'lumotlaringizni himoya qilish uchun tegishli xavfsizlik choralarini qo'llaymiz. Ma'lumotlaringiz
              xavfsiz saqlanadi va faqat buyurtmalaringizni qayta ishlash uchun zarur bo'lgan vakolatli xodimlar tomonidan
              foydalaniladi.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">4. Ma'lumotlarni Saqlash</h3>
            <p>
              Biz shaxsiy ma'lumotlaringizni faqat to'plangan maqsadlar uchun zarur bo'lgan muddat davomida yoki amaldagi
              qonunchilik talab qilganicha saqlaymiz. Istalgan vaqtda Telegram orqali biz bilan bog'lanib,
              ma'lumotlaringizni o'chirishni so'rashingiz mumkin.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">5. Sizning Huquqlaringiz</h3>
            <p>
              Siz bizda saqlanayotgan shaxsiy ma'lumotlaringizni ko'rish, tuzatish yoki o'chirish huquqiga egasiz.
              Ushbu huquqlardan foydalanish uchun Telegram orqali {SITE.telegram} ga murojaat qiling.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">6. Aloqa</h3>
            <p>
              Ushbu Maxfiylik Siyosati haqida savollaringiz bo'lsa, Telegram orqali biz bilan bog'laning:{' '}
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                {SITE.telegram}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
