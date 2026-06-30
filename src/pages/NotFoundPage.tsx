import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Home, Search } from 'lucide-react'
import { SEOHead } from '@/components/ui/SEOHead'
import { Button } from '@/components/ui/Button'
import { CATEGORIES } from '@/constants'

export function NotFoundPage() {
  return (
    <>
      <SEOHead title="404 — Sahifa Topilmadi" />

      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark">
        {/* Italian pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '35px 35px'
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.02] pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,1) 40px, rgba(255,255,255,1) 41px)'
        }} />

        {/* Decorative lines */}
        <div className="absolute top-20 left-10 w-20 h-[1px] bg-gold/20" />
        <div className="absolute bottom-20 right-10 w-32 h-[1px] bg-gold/20" />
        <div className="absolute top-1/3 right-16 w-[1px] h-16 bg-gold/10" />
        <div className="absolute bottom-1/3 left-16 w-[1px] h-24 bg-gold/10" />

        <div className="relative z-10 text-center px-6 max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Gold accent */}
            <div className="w-12 h-[2px] bg-gold mx-auto mb-8" />

            <h1 className="text-9xl md:text-[10rem] font-[family-name:var(--font-heading-alt)] text-gold font-light italic leading-none mb-4">
              404
            </h1>

            <div className="w-16 h-[1px] bg-gold/30 mx-auto mb-6" />

            <p className="text-lg md:text-xl text-white/60 font-[family-name:var(--font-body)] mb-2">
              Bu sahifa topilmadi
            </p>
            <p className="text-sm text-white/30 font-[family-name:var(--font-small)] mb-8 leading-relaxed">
              Qidirgan sahifangiz mavjud emas yoki ko'chirilgan bo'lishi mumkin.<br />
              Katalogimizni ko'rib chiqing yoki bosh sahifaga qayting.
            </p>

            {/* Category quick links */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/catalog?category=${cat.id}`}
                  className="px-4 py-2 text-[11px] uppercase tracking-wider text-white/40 hover:text-gold border border-white/10 hover:border-gold/30 transition-all duration-300 font-[family-name:var(--font-small)]"
                >
                  {cat.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/">
                <Button variant="gold" size="lg" className="tracking-wider uppercase text-xs px-8">
                  <Home size={16} />
                  Bosh Sahifaga Qaytish
                </Button>
              </Link>
              <Link to="/catalog">
                <Button variant="outline" size="lg" className="tracking-wider uppercase text-xs px-8 text-white border-white/20 hover:bg-white hover:text-dark">
                  <Search size={16} />
                  Katalogni Ko'rish
                </Button>
              </Link>
            </div>

            <div className="mt-12">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs text-white/20 hover:text-gold transition-colors font-[family-name:var(--font-small)] uppercase tracking-wider"
              >
                <ArrowLeft size={12} />
                Orqaga
              </Link>
            </div>

            {/* Gold accent bottom */}
            <div className="w-12 h-[2px] bg-gold mx-auto mt-8" />
          </motion.div>
        </div>
      </div>
    </>
  )
}
