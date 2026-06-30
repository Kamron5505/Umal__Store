import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SORT_OPTIONS, CATEGORIES } from '@/constants'
import { SEOHead } from '@/components/ui/SEOHead'
import type { ProductCategory, ProductSize } from '@/types'
import { Button } from '@/components/ui/Button'

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(
    searchParams.get('category') as ProductCategory | null
  )
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 99999999])
  const [selectedSizes, setSelectedSizes] = useState<ProductSize[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const filterValue = searchParams.get('filter')

  // Sync search from URL params
  useEffect(() => {
    const searchFromUrl = searchParams.get('search')
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl)
    }
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS]

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Filter by special filter
    if (filterValue === 'new') {
      result = result.filter((p) => p.isNew)
    } else if (filterValue === 'bestsellers') {
      result = result.filter((p) => p.isBestSeller)
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Price range
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Sizes
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      )
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'newest':
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        break
    }

    return result
  }, [selectedCategory, filterValue, searchQuery, priceRange, selectedSizes, sortBy])

  const clearFilters = () => {
    setSelectedCategory(null)
    setSearchQuery('')
    setPriceRange([0, 99999999])
    setSelectedSizes([])
    setSortBy('newest')
    setSearchParams({})
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim())
    }
    if (selectedCategory) {
      params.set('category', selectedCategory)
    }
    if (filterValue) {
      params.set('filter', filterValue)
    }
    navigate(`/catalog${params.toString() ? `?${params.toString()}` : ''}`, { replace: true })
  }

  const hasFilters = selectedCategory || searchQuery || selectedSizes.length > 0 || filterValue
  const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  return (
    <>
      <SEOHead title="Katalog" />

      {/* Spacer for fixed header */}
      <div className="h-[120px] md:h-[140px]" />

      <section className="section-padding pt-8">
        <div className="container-luxury">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <SectionHeading
                title={
                  searchQuery
                    ? `Qidiruv: "${searchQuery}"`
                    : selectedCategory
                    ? CATEGORIES.find((c) => c.id === selectedCategory)?.label || 'Katalog'
                    : filterValue === 'new'
                    ? "Yangi Kelganlar"
                    : filterValue === 'bestsellers'
                    ? "Eng Ko'p Sotilganlar"
                    : 'Barcha Mahsulotlar'
                }
                subtitle={`${filteredProducts.length} ta mahsulot`}
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <form onSubmit={handleSearch} className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 h-10 pl-9 pr-3 bg-secondary-bg border-none text-sm text-text focus:outline-none focus:ring-1 focus:ring-gold font-[family-name:var(--font-body)]"
                />
              </form>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 px-3 bg-secondary-bg border-none text-sm text-text focus:outline-none focus:ring-1 focus:ring-gold font-[family-name:var(--font-body)] cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden h-12 px-4 flex items-center justify-center gap-2 bg-secondary-bg text-sm font-[family-name:var(--font-small)] min-w-[44px]"
              >
                <SlidersHorizontal size={16} />
                <span className="hidden sm:inline">Filtrlash</span>
              </button>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filters sidebar */}
            <aside
              className={cn(
                'w-64 shrink-0 hidden md:block',
                showFilters && 'block fixed inset-0 z-50 bg-white px-5 py-6 pt-20 pb-24 overflow-y-auto'
              )}
            >
              {/* Close button for mobile */}
              {showFilters && (
                <button
                  onClick={() => setShowFilters(false)}
                  className="fixed top-4 right-4 z-[60] md:hidden h-11 w-11 bg-dark text-white flex items-center justify-center shadow-lg"
                >
                  <X size={18} />
                </button>
              )}

              <div className="space-y-8">
                {/* Categories */}
                <div>
                  <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-4">
                    Kategoriyalar
                  </h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={cn(
                        'block w-full text-left text-sm py-1.5 transition-colors font-[family-name:var(--font-body)]',
                        !selectedCategory && !filterValue
                          ? 'text-gold font-medium'
                          : 'text-text-secondary hover:text-text'
                      )}
                    >
                      Barcha Mahsulotlar
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id as ProductCategory)}
                        className={cn(
                          'block w-full text-left text-sm py-1.5 transition-colors font-[family-name:var(--font-body)]',
                          selectedCategory === cat.id
                            ? 'text-gold font-medium'
                            : 'text-text-secondary hover:text-text'
                        )}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price range */}
                <div>
                  <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-4">
                    Narx Oralig'i
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-text-secondary font-[family-name:var(--font-small)]">
                      <input
                        type="number"
                        placeholder="Min"
                        value={priceRange[0] === 0 ? '' : priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([Number(e.target.value) || 0, priceRange[1]])
                        }
                        className="w-full h-8 px-2 bg-secondary-bg border-none text-xs text-text focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                      <span>—</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={priceRange[1] === 99999999 ? '' : priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([priceRange[0], Number(e.target.value) || 99999999])
                        }
                        className="w-full h-8 px-2 bg-secondary-bg border-none text-xs text-text focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>
                </div>

                {/* Sizes */}
                <div>
                  <h4 className="text-xs tracking-wider uppercase text-text font-[family-name:var(--font-small)] font-medium mb-4">
                    O'lchamlar
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() =>
                          setSelectedSizes((prev) =>
                            prev.includes(size)
                              ? prev.filter((s) => s !== size)
                              : [...prev, size]
                          )
                        }
                        className={cn(
                          'h-9 w-9 text-xs font-medium border transition-colors font-[family-name:var(--font-small)]',
                          selectedSizes.includes(size)
                            ? 'bg-dark text-white border-dark'
                            : 'bg-white text-text border-border hover:border-dark'
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear filters */}
                {hasFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="w-full">
                    Filtrlarni Tozalash
                  </Button>
                )}
              </div>
            </aside>

            {/* Product grid */}
            <div className="flex-1">
              {/* Mobile search */}
              <form onSubmit={handleSearch} className="relative md:hidden mb-6">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Mahsulotlarni qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 bg-secondary-bg border-none text-sm text-text focus:outline-none focus:ring-1 focus:ring-gold font-[family-name:var(--font-body)]"
                />
              </form>

              {/* Search results info */}
              {searchQuery && filteredProducts.length > 0 && (
                <p className="text-sm text-text-secondary font-[family-name:var(--font-body)] mb-4">
                  "{searchQuery}" bo'yicha {filteredProducts.length} ta natija topildi
                </p>
              )}

              {filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                  <Search size={48} className="mx-auto text-border mb-4" />
                  <p className="text-text-secondary font-[family-name:var(--font-body)] mb-2">
                    {searchQuery
                      ? `"${searchQuery}" bo'yicha hech narsa topilmadi`
                      : "Hech qanday mahsulot topilmadi."}
                  </p>
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Filtrlarni Tozalash
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
