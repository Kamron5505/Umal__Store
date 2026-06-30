import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HERO_SLIDES } from '@/data/products'
import { Button } from '@/components/ui/Button'
import { Star, Truck, Shield } from 'lucide-react'

export function HeroSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [])

  const slide = HERO_SLIDES[current]

  return (
    <section className="relative h-screen min-h-[580px] md:min-h-[650px] max-h-[1000px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.15, opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 bg-dark"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/60 to-dark/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-dark/10 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(176,141,87,0.08),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.03),transparent_50%)] z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-dark via-[#1a1a1a] to-[#1a1a1a]" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute top-0 right-0 w-1/3 h-full z-10 opacity-[0.03] pointer-events-none">
        <div className="h-full w-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,1) 40px, rgba(255,255,255,1) 41px)'
        }} />
      </div>

      <div className="relative z-20 h-full flex items-center">
        <div className="container-luxury w-full pb-20 md:pb-28">
          <div className="flex items-center justify-between">
            {/* Left side — text content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="max-w-2xl lg:max-w-3xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-[1px] bg-gold" />
                  <span className="text-[11px] tracking-[0.25em] uppercase text-gold/80 font-[family-name:var(--font-small)] font-medium">
                    {slide.subtitle}
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white font-[family-name:var(--font-heading-alt)] font-light italic leading-[1.08] mb-4 md:mb-6 text-balance">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/50 font-[family-name:var(--font-body)] mb-8 md:mb-10 max-w-lg leading-relaxed tracking-wide">
                  {slide.description}
                </p>
                <Link to={slide.ctaLink}>
                  <Button
                  variant="gold"
                  size="lg"
                  className="text-xs tracking-[0.25em] uppercase px-8 md:px-10 h-12 md:h-13"
                  >
                    {slide.cta}
                  </Button>
                </Link>

                <p className="mt-6 md:mt-8 text-[10px] md:text-[11px] text-white/20 font-[family-name:var(--font-heading-alt)] italic tracking-widest">
                  Premium. Uslub. Sifat.
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Right side — decorative element */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`deco-${current}`}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="hidden lg:block shrink-0"
              >
                <div className="relative">
                  {/* Floating product frame */}
                  <div className="relative w-[280px]">
                    {/* Gold border frame */}
                    <div className="absolute -inset-1 border border-gold/20" />
                    <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-gold/40" />
                    <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-gold/40" />
                    <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-gold/40" />
                    <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-gold/40" />

                    {/* Product image */}
                    <div className="relative aspect-[3/4] bg-gradient-to-br from-white/[0.06] to-white/[0.02] overflow-hidden">
                      <img
                        src={slide.image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />

                      {/* Bottom badge */}
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <div className="flex items-center gap-2 mb-2">
                          {[1,2,3,4,5].map((i) => (
                            <Star key={i} size={10} className="fill-gold text-gold" />
                          ))}
                          <span className="text-[10px] text-white/50 ml-1 font-[family-name:var(--font-small)]">4.9</span>
                        </div>
                        <p className="text-sm text-white/80 font-[family-name:var(--font-heading-alt)] font-light italic">
                          Premium Kollektsiya
                        </p>
                        <p className="text-[10px] text-gold-light/60 uppercase tracking-wider font-[family-name:var(--font-small)] mt-1">
                          2025 Bahor/Yoz
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Floating stat cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="absolute -bottom-6 -left-8 bg-dark/90 backdrop-blur-md border border-gold/15 p-4 min-w-[160px]"
                  >
                    <div className="flex items-center gap-3">
                      <Truck size={16} className="text-gold shrink-0" />
                      <div>
                        <p className="text-xs text-white/60 font-[family-name:var(--font-small)]">Yetkazib berish</p>
                        <p className="text-sm text-white font-[family-name:var(--font-heading-alt)] font-light">5-12 Kun</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                    className="absolute -top-4 -right-6 bg-dark/90 backdrop-blur-md border border-gold/15 p-4 min-w-[140px]"
                  >
                    <div className="flex items-center gap-3">
                      <Shield size={16} className="text-gold shrink-0" />
                      <div>
                        <p className="text-xs text-white/60 font-[family-name:var(--font-small)]">Sifat</p>
                        <p className="text-sm text-white font-[family-name:var(--font-heading-alt)] font-light">100% Kafolat</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center items-center gap-4">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-700 ${
              index === current
                ? 'w-16 h-[2px] bg-gold'
                : 'w-10 h-[1px] bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Slayd ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
