import { SEOHead } from '@/components/ui/SEOHead'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SITE } from '@/constants'

export function TermsPage() {
  return (
    <>
      <SEOHead title="Terms of Service" />

      {/* Spacer */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury max-w-3xl">
          <SectionHeading title="Xizmat Ko'rsatish Shartlari" subtitle="Oxirgi yangilanish: 2025" />

          <div className="space-y-6 text-sm text-text-secondary font-[family-name:var(--font-body)] leading-relaxed">
            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">1. Shartlarni Qabul Qilish</h3>
            <p>
              {SITE.name} veb-sayti va xizmatlaridan foydalangan holda, siz ushbu Xizmat Ko'rsatish Shartlariga
              rozilik bildirasiz. Agar ushbu shartlarning biror qismiga rozi bo'lmasangiz, iltimos, xizmatlarimizdan
              foydalanmang.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">2. Mahsulotlar va Narxlar</h3>
            <p>
              Barcha narxlar O'zbekiston Somida (UZS) ko'rsatilgan. Narxlarni istalgan vaqtda o'zgartirish huquqini
              saqlab qolamiz. Mahsulot rasmlari tasviriy maqsadlarda; haqiqiy mahsulotlar biroz farq qilishi mumkin.
              Ta'riflar va narxlarning aniqligini ta'minlashga harakat qilamiz, ammo xatolar yuz berishi mumkin.
              Bunday hollarda, buyurtmani qayta ishlashdan oldin siz bilan bog'lanib tasdiqlaymiz.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">3. Buyurtmalar</h3>
            <p>
              Buyurtmalar menejerimiz tomonidan Telegram orqali tasdiqlanadi. Istalgan buyurtmani rad etish yoki
              bekor qilish huquqini saqlab qolamiz. Buyurtma tasdiqlangandan so'ng, siz yetkazib berish tafsilotlari
              va kuzatuv ma'lumotlarini olasiz.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">4. Yetkazib Berish</h3>
            <p>
              Biz O'zbekistonning barcha hududlariga yetkazib beramiz. Yetkazib berish muddatlari 5–12 kun deb
              taxmin qilinadi va kafolatlanmaydi. Kutilmagan holatlar yoki uchinchi tomon logistika hamkorlari
              sababli kechikishlar uchun javobgar emasmiz.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">5. Qaytarish va To'lovni Qaytarish</h3>
            <p>
              Yetkazib berilgandan keyin 14 kun ichida foydalanilmagan mahsulotlarni asl qadoqida qaytarishingiz
              mumkin. Mahsulotlar kiyilmagan va barcha yorliqlari bilan bo'lishi kerak. Qaytarish uchun yetkazib
              berish xarajatlari mijoz tomonidan qoplanadi, agar mahsulot nuqsonli bo'lmasa.
            </p>

            <h3 className="text-lg font-[family-name:var(--font-heading)] text-text">6. Aloqa</h3>
            <p>
              Ushbu shartlar haqida savollaringiz bo'lsa, Telegram orqali biz bilan bog'laning:{' '}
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
