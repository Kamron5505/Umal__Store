import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './Button'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('umal-cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('umal-cookie-consent', 'true')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-dark text-white p-4 md:p-6"
        >
          <div className="container-luxury flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/80 font-[family-name:var(--font-body)]">
              We use cookies to enhance your browsing experience. By continuing, you agree to our use of cookies.
            </p>
            <div className="flex gap-3 shrink-0">
              <Button variant="outline" size="sm" onClick={accept} className="border-white/30 text-white hover:bg-white hover:text-dark">
                Accept
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
