export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: ProductCategory
  subcategory?: string
  colors: ProductColor[]
  sizes: ProductSize[]
  materials: string[]
  isNew: boolean
  isBestSeller: boolean
  rating: number
  reviewCount: number
  createdAt: string
}

export type ProductCategory =
  | 'outerwear'
  | 'suits'
  | 'shirts'
  | 'trousers'
  | 'knitwear'
  | 'accessories'
  | 'shoes'

export interface ProductColor {
  name: string
  hex: string
  image?: string
}

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '38' | '39' | '40' | '41' | '42' | '43' | '44'

export interface CartItem {
  product: Product
  quantity: number
  color: ProductColor
  size: ProductSize
}

export interface Review {
  id: string
  name: string
  city: string
  rating: number
  text: string
  date: string
  avatar?: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface FilterState {
  category: ProductCategory | null
  priceRange: [number, number]
  sizes: ProductSize[]
  colors: string[]
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular'
  search: string
}

export interface ContactForm {
  name: string
  phone: string
  message: string
}

export interface OrderForm {
  productId: string
  name: string
  phone: string
  color: string
  size: string
  quantity: number
  city: string
  address: string
}

export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface BenefitItem {
  icon: string
  title: string
  description: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  id: string
  items: CartItem[]
  customerName: string
  customerPhone: string
  customerCity?: string
  customerAddress?: string
  totalPrice: number
  status: OrderStatus
  createdAt: string
  updatedAt?: string
  note?: string
}

export interface AdminState {
  isAuthenticated: boolean
  orders: Order[]
  customProducts: Product[]
}
