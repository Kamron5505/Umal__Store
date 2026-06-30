import type { NavItem, StatItem, BenefitItem } from '@/types'

export const SITE = {
  name: 'UMAL',
  slogan: 'Erkaklar Modasining O\'zbekcha Namunasi',
  subtitle: 'Premium Uslub',
  description: 'Premium erkaklar modasi. Xitoydan O\'zbekistonga olib kelingan eng yaxshi sifatli kiyimlar.',
  url: 'https://umalstore.uz',
  telegram: '@umal_store_admin',
  telegramUrl: 'https://t.me/umal_store_admin',
  reviewsUrl: 'https://t.me/UMAL_OTZIVI',
  instagramUrl: 'https://www.instagram.com/um_al_store',
  deliveryTime: '5–12 Kun',
  deliveryCountries: ['Oʻzbekiston'],
  email: 'info@umalstore.uz',
  madeIn: 'Xitoy — O\'zbekiston 🇺🇿',
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: 'Bosh Sahifa', href: '/' },
  {
    label: 'Kollektsiya',
    href: '/catalog',
    children: [
      { label: 'Barcha Mahsulotlar', href: '/catalog' },
      { label: 'Yangi Kelganlar', href: '/catalog?filter=new' },
      { label: 'Eng Ko\'p Sotilgan', href: '/catalog?filter=bestsellers' },
      { label: 'Paltolar', href: '/catalog?category=outerwear' },
      { label: 'Kostyumlar', href: '/catalog?category=suits' },
      { label: 'Ko\'ylaklar', href: '/catalog?category=shirts' },
      { label: 'Shimlar', href: '/catalog?category=trousers' },
      { label: 'Trikotaj', href: '/catalog?category=knitwear' },
      { label: 'Aksessuarlar', href: '/catalog?category=accessories' },
      { label: 'Poyabzallar', href: '/catalog?category=shoes' },
    ],
  },
  { label: 'Biz Haqimizda', href: '/about' },
  { label: 'Yetkazib Berish', href: '/delivery' },
  { label: 'Sharhlar', href: '/reviews' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Aloqa', href: '/contact' },
]

export const CATEGORIES = [
  { id: 'outerwear', label: 'Paltolar', image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=500&fit=crop&auto=format', count: 24, italian: 'Premium Paltolar' },
  { id: 'suits', label: 'Kostyumlar', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop&auto=format', count: 18, italian: 'Elite Kostyumlar' },
  { id: 'shirts', label: "Ko'ylaklar", image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&auto=format', count: 32, italian: "Klassik Ko'ylaklar" },
  { id: 'trousers', label: 'Shimlar', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop&auto=format', count: 20, italian: 'Nafis Shimlar' },
  { id: 'knitwear', label: "Trikotaj", image: 'https://images.unsplash.com/photo-1434389677669-e08b4cda3a2e?w=400&h=500&fit=crop&auto=format', count: 15, italian: 'Yuqori Sifatli Trikotaj' },
  { id: 'accessories', label: 'Aksessuarlar', image: 'https://images.unsplash.com/photo-1589756823695-278bc923f962?w=400&h=500&fit=crop&auto=format', count: 28, italian: 'Zamonaviy Aksessuarlar' },
  { id: 'shoes', label: 'Poyabzallar', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&auto=format', count: 12, italian: 'Qo\'l Mehnati Poyabzallar' },
] as const

export const STATS: StatItem[] = [
  { value: 5000, suffix: '+', label: 'Mamnun Mijozlar' },
  { value: 12, suffix: ' kun', label: 'Tez Yetkazib Berish' },
  { value: 100, suffix: '%', label: "Sifat Kafolati" },
  { value: 7, suffix: '', label: "Ishonch Yillari" },
]

export const BENEFITS: BenefitItem[] = [
  { icon: 'Shield', title: 'Premium Sifat', description: "Zamonaviy janob uchun sinchkovlik bilan tanlangan hashamatli kiyimlar." },
  { icon: 'Tag', title: "Qulay Narxlar", description: "Aqlli narxlarda hashamatli sifat. Har bir byudjet uchun premium moda." },
  { icon: 'Truck', title: "O'zbekiston Bo'ylab Yetkazish", description: "5–12 kun ichida istalgan hududga tez va ishonchli yetkazib berish." },
  { icon: 'MessageCircle', title: 'Telegram Qo\'llab-quvvatlash', description: "Telegram orqali tezkor yordam. Biz har doim yordam berishga tayyormiz." },
]

export const FAQ_DATA = [
  {
    id: '1',
    question: 'Yetkazib berish qancha vaqt oladi?',
    answer: "O'zbekiston bo'ylab yetkazib berish 5–12 kun davom etadi. Buyurtmangiz xavfsiz va o'z vaqtida yetib borishini ta'minlash uchun ishonchli logistika hamkorlari bilan ishlaymiz.",
  },
  {
    id: '2',
    question: 'Qanday to\'lov usullarini qabul qilasiz?',
    answer: "Yetkazib berishda naqd pul va onlayn to'lovlarni qabul qilamiz. Menejerimiz buyurtma berganingizdan so'ng siz bilan bog'lanib, eng qulay to'lov usulini muhokama qiladi.",
  },
  {
    id: '3',
    question: 'Mahsulotni qaytarish mumkinmi?',
    answer: "Ha, yetkazib berilgandan keyin 14 kun ichida mahsulotni qaytarishingiz mumkin. Mahsulot ishlatilmagan, asl qadoqida va barcha yorliqlari bilan bo'lishi kerak. Qaytarish yo'riqnomasi uchun Telegram qo'llab-quvvatlash xizmatimizga murojaat qiling.",
  },
  {
    id: '4',
    question: "O'z o'lchamimni qanday bilsam bo'ladi?",
    answer: "Har bir mahsulot sahifasida batafsil o'lcham jadvali mavjud. Agar o'lchamingizga ishonchingiz komil bo'lmasa, Telegram qo'llab-quvvatlash xizmatimizga murojaat qiling va biz mukammal moslikni topishga yordam beramiz.",
  },
  {
    id: '5',
    question: "O'zbekistonning barcha hududlariga yetkazib berasizmi?",
    answer: "Ha, biz O'zbekistonning barcha shaharlari va viloyatlariga yetkazib beramiz, jumladan Toshkent, Samarqand, Buxoro, Farg'ona, Andijon, Namangan va boshqalar.",
  },
  {
    id: '6',
    question: "Siz bilan qanday bog'lanishim mumkin?",
    answer: "Eng tez usul — Telegram: @umal_store_admin. Shuningdek, veb-saytimizdagi aloqa formasidan foydalanishingiz mumkin va biz 24 soat ichida javob beramiz.",
  },
]

export const PRODUCT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const

export const SORT_OPTIONS = [
  { value: 'newest', label: "Eng Yangilar" },
  { value: 'price-asc', label: 'Narx: Arzondan Qimmatga' },
  { value: 'price-desc', label: 'Narx: Qimmatdan Arzonga' },
  { value: 'popular', label: 'Eng Ommabop' },
] as const

export const PRICE_RANGES = [
  { label: '200,000 UZS gacha', min: 0, max: 200000 },
  { label: '200,000 – 400,000 UZS', min: 200000, max: 400000 },
  { label: '400,000 – 600,000 UZS', min: 400000, max: 600000 },
  { label: '600,000 – 1,000,000 UZS', min: 600000, max: 1000000 },
  { label: '1,000,000 UZS dan yuqori', min: 1000000, max: 99999999 },
] as const
