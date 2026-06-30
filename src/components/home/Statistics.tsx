import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from 'react-countup'
import { STATS } from '@/constants'

export function Statistics() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 md:py-24 bg-dark text-white relative overflow-hidden">
      {/* Italian texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
        backgroundSize: '35px 35px'
      }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />

      <div className="container-luxury relative z-10">
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-heading-alt)] font-light italic text-gold mb-3">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                    enableScrollSpy
                    separator=","
                  />
                ) : (
                  '0'
                )}
              </div>
              {/* Gold divider */}
              <div className="w-8 h-[1px] bg-gold/40 mx-auto mb-3" />
              <p className="text-sm text-white/40 font-[family-name:var(--font-small)] uppercase tracking-[0.15em] text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
