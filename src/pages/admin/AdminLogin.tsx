import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, ShieldAlert } from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'

export function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const login = useAdminStore((s) => s.login)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(password)) {
      navigate('/admin')
    } else {
      setError(true)
      setTimeout(() => setError(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="bg-white/5 border border-white/10 p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gold/10 flex items-center justify-center mx-auto mb-4 border border-gold/20">
              <Lock size={24} className="text-gold" />
            </div>
            <h1 className="text-xl font-[family-name:var(--font-heading-alt)] text-white font-light italic">
              Admin Panel
            </h1>
            <p className="text-xs text-white/30 mt-2 font-[family-name:var(--font-small)]">
              UMAL Admin Panelga kirish
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="password"
                placeholder="Parolni kiriting"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 px-4 bg-white/5 border border-white/20 text-white text-sm focus:outline-none focus:border-gold/50 transition-colors font-[family-name:var(--font-body)] placeholder:text-white/20"
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full h-11 bg-gold text-white text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-small)] hover:bg-gold-hover transition-colors"
            >
              Kirish
            </button>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-red-400 text-center flex items-center justify-center gap-1.5 font-[family-name:var(--font-small)]"
              >
                <ShieldAlert size={12} />
                Noto'g'ri parol! Qayta urinib ko'ring.
              </motion.p>
            )}
          </form>
        </div>
      </motion.div>
    </div>
  )
}
