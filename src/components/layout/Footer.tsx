import { Link } from 'react-router-dom'
import { SITE, NAV_ITEMS } from '@/constants'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowRight } from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      toast.success("Obuna bo'lganingiz uchun rahmat!")
      setEmail('')
    }
  }

  return (
    <footer className="bg-dark text-white italian-texture">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-luxury py-14 md:py-20">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-[10px] tracking-[0.2em] uppercase text-gold-light/60 mb-4 font-[family-name:var(--font-small)] font-medium">
              Yangiliklarga Obuna Bo'ling
            </p>
            <h3 className="text-2xl md:text-4xl font-[family-name:var(--font-heading-alt)] mb-4 text-white font-light italic">
              Eng So'nggi Yangiliklardan Xabardor Bo'ling
            </h3>
            <p className="text-xs md:text-sm text-white/40 font-[family-name:var(--font-body)] mb-6 md:mb-8 max-w-md mx-auto">
              Eksklyuziv aksiyalar, yangi kollektsiyalar va uslubiy maslahatlarni pochtangizga oling.
            </p>
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder="Email manzilingiz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/30 h-11 text-sm tracking-wider"
                required
              />
              <Button type="submit" variant="gold" size="md" className="tracking-wider uppercase text-xs">
                Obuna Bo'lish <ArrowRight size={14} />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container-luxury py-10 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              <img
                src="/images/logo.jpg"
                alt="UMAL Style"
                className="h-10 w-auto object-contain brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
            </Link>
            <p className="text-sm text-white/40 font-[family-name:var(--font-body)] leading-relaxed mb-6">
              {SITE.description}
            </p>
            <p className="text-xs text-white/30 font-[family-name:var(--font-small)] italic">
              {SITE.madeIn}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold-light/70 mb-6 font-[family-name:var(--font-small)] font-medium">
              Menyu
            </h4>
            <ul className="space-y-3.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-white/50 hover:text-gold-light transition-colors duration-300 font-[family-name:var(--font-body)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold-light/70 mb-6 font-[family-name:var(--font-small)] font-medium">
              Kollektsiya
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Paltolar', id: 'outerwear' },
                { label: 'Kostyumlar', id: 'suits' },
                { label: "Ko'ylaklar", id: 'shirts' },
                { label: 'Shimlar', id: 'trousers' },
                { label: 'Trikotaj', id: 'knitwear' },
                { label: 'Aksessuarlar', id: 'accessories' },
                { label: 'Poyabzallar', id: 'shoes' },
              ].map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/catalog?category=${cat.id}`}
                    className="text-sm text-white/50 hover:text-gold-light transition-colors duration-300 font-[family-name:var(--font-body)]"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold-light/70 mb-6 font-[family-name:var(--font-small)] font-medium">
              Aloqa
            </h4>
            <ul className="space-y-3.5 text-sm text-white/50 font-[family-name:var(--font-body)]">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors duration-300"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors duration-300"
                >
                  Telegram: {SITE.telegram}
                </a>
              </li>
              <li>
                <a
                  href={SITE.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors duration-300"
                >
                  Sharhlar Kanali
                </a>
              </li>
              <li className="text-white/30">
                Yetkazib berish: {SITE.deliveryTime}
              </li>
              <li className="text-white/30">
                O'zbekiston bo'ylab
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container-luxury py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/30 font-[family-name:var(--font-small)] tracking-wider">
            &copy; {new Date().getFullYear()} {SITE.name} Style. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-4 md:gap-6 text-[11px] text-white/30 font-[family-name:var(--font-small)] tracking-wider">
            <Link to="/privacy" className="hover:text-gold-light transition-colors duration-300">
              Maxfiylik Siyosati
            </Link>
            <Link to="/terms" className="hover:text-gold-light transition-colors duration-300">
              Xizmat Ko'rsatish Shartlari
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
