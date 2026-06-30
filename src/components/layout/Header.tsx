import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, Heart, ShoppingBag, ChevronDown, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, SITE } from '@/constants'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { useCartStore } from '@/store/useCartStore'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const favoriteCount = useFavoritesStore((s) => s.favoriteIds.length)
  const cartCount = useCartStore((s) => s.itemCount())

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveMegaMenu(null)
    setSearchOpen(false)
  }, [location])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchInput.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchInput.trim())}`)
      setSearchOpen(false)
      setSearchInput('')
    }
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
          scrolled
            ? 'bg-white/98 backdrop-blur-lg shadow-soft'
            : 'bg-transparent'
        )}
      >
        {/* Top bar */}
        <div className="hidden md:block border-b border-border/40 py-2.5">
          <div className="container-luxury flex items-center justify-between">
            <p className="text-[11px] tracking-[0.15em] uppercase text-text-muted font-[family-name:var(--font-small)]">
              {SITE.slogan}
            </p>
            <div className="flex items-center gap-6 text-[11px] tracking-[0.1em] uppercase text-text-muted font-[family-name:var(--font-small)]">
              <span>Yetkazib berish: {SITE.deliveryTime}</span>
              <span className="w-[1px] h-3 bg-border" />
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors duration-300"
              >
                Telegram Qo'llab-quvvatlash
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="border-b border-border/40">
          <div className="container-luxury flex items-center justify-between h-14 md:h-20">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2.5 -ml-2 text-text hover:text-gold transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menyu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className={cn(
                'flex items-center gap-0 group shrink-0',
                scrolled ? '' : 'bg-black/30 backdrop-blur-sm rounded px-3 py-1'
              )}
            >
              <img
                src="/images/logo.jpg"
                alt="UMAL Style"
                className={cn(
                  'h-7 md:h-10 w-auto object-contain transition-all duration-300'
                )}
              />
            </Link>



            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-10">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveMegaMenu(item.label)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <Link
                    to={item.href}
                    className={cn(
                      'text-[11px] tracking-[0.15em] uppercase font-[family-name:var(--font-small)] py-2 transition-all duration-300 flex items-center gap-1.5',
                      location.pathname === item.href
                        ? 'text-gold'
                        : 'text-text-muted hover:text-text'
                    )}
                  >
                    {item.label}
                    {item.children && <ChevronDown size={12} className="mt-0.5" />}
                  </Link>
                  {item.children && activeMegaMenu === item.label && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white border border-border-light shadow-elevated p-8 min-w-[260px]"
                      >
                        <div className="grid gap-1.5">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              to={child.href}
                              className="text-sm text-text-secondary hover:text-gold transition-colors py-1.5 font-[family-name:var(--font-body)]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Admin button */}
            <Link
              to="/admin"
              className="hidden md:inline-flex items-center gap-1.5 h-8 px-3 text-[10px] tracking-[0.15em] uppercase border border-gold/30 text-gold/70 hover:text-gold hover:border-gold/60 transition-all duration-300 font-[family-name:var(--font-small)] mr-2"
            >
              <Shield size={11} />
              Admin
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 md:p-2.5 text-text-muted hover:text-gold transition-colors duration-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Qidirish"
              >
                <Search size={17} />
              </button>
              <Link
                to="/favorites"
                className="p-2.5 md:p-2.5 text-text-muted hover:text-gold transition-colors duration-300 relative min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Sevimlilar"
              >
                <Heart size={17} />
                {favoriteCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 bg-gold text-white text-[9px] flex items-center justify-center font-[family-name:var(--font-small)] font-medium">
                    {favoriteCount}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                className="p-2.5 md:p-2.5 text-text-muted hover:text-gold transition-colors duration-300 relative min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Savatcha"
              >
                <ShoppingBag size={17} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 bg-dark text-white text-[9px] flex items-center justify-center font-[family-name:var(--font-small)] font-medium">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-b border-border/40 bg-white overflow-hidden"
            >
              <div className="container-luxury py-5">
                <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    placeholder="Mahsulotlarni qidirish..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-secondary-bg border border-border/60 text-text focus:outline-none focus:border-gold transition-colors text-sm font-[family-name:var(--font-body)]"
                    autoFocus
                  />
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 z-60 w-full max-w-xs bg-primary-bg pt-20 overflow-y-auto border-r border-border-light"
          >
            <nav className="px-8 py-6 space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      'block py-3 text-sm tracking-[0.15em] uppercase font-[family-name:var(--font-small)] border-b border-border/30 transition-colors min-h-[44px] flex items-center',
                      location.pathname === item.href ? 'text-gold' : 'text-text-muted hover:text-text'
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 space-y-0.5 mt-0.5 mb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block py-2 text-sm text-text-secondary hover:text-gold transition-colors font-[family-name:var(--font-body)] min-h-[40px] flex items-center"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-8 border-t border-border/40 mt-8 space-y-4">
                {/* Admin link in mobile menu */}                  <Link
                    to="/admin"
                    className="flex items-center gap-3 py-3 text-sm tracking-[0.15em] uppercase font-[family-name:var(--font-small)] text-gold/70 hover:text-gold border-b border-gold/10 transition-colors min-h-[44px]"
                  >
                    <Shield size={15} />
                    Admin Panel
                  </Link>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase text-text-muted mb-3 font-[family-name:var(--font-small)]">
                    Aloqa
                  </p>
                  <a
                    href={SITE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-gold transition-colors font-[family-name:var(--font-body)]"
                  >
                    Telegram: {SITE.telegram}
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/40 z-50 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
