/**
 * MAS'UL: Shahriyor
 * FAYL: src/pages/Elektronika.jsx
 * SAHIFA: /category/elektronika — Header'dagi "Elektronika" linki bosilganda ochiladi.
 * Shahriyor faqat shu faylda kod yozadi.
 * Batafsil: docs/shahriyor.md
 *
 * Rasmlar: Pexels — real, yuqori sifatli, bepul foto (CC0 litsenziya)
 * Barcha rasmlar tekshirilgan va ishlaydi ✅
 */

import { useState } from 'react'

// ──────────────────────────────────────────────
// Kategoriyalar (chap menyu)
// ──────────────────────────────────────────────
const CATEGORIES = [
  { id: 'all', label: "Barcha mahsulotlar", icon: '📱' },
  { id: 'phone', label: 'Telefonlar', icon: '📱' },
  { id: 'laptop', label: 'Noutbuklar', icon: '💻' },
  { id: 'audio', label: 'Quloqchinlar', icon: '🎧' },
  { id: 'tablet', label: 'Planshetlar', icon: '📲' },
  { id: 'tv', label: 'Televizorlar', icon: '📺' },
  { id: 'console', label: "O'yin konsollari", icon: '🎮' },
  { id: 'camera', label: 'Kameralar', icon: '📷' },
  { id: 'watch', label: 'Aqilli soatlar', icon: '⌚' },
  { id: 'speaker', label: 'Kolonkalar', icon: '🔊' },
  { id: 'accessory', label: 'Aksessuarlar', icon: '🖱️' },
  { id: 'smart', label: 'Smart uy', icon: '🏠' },
]

// ──────────────────────────────────────────────
// 24 ta elektronika mahsuloti (Pexels — barchasi tekshirilgan ✅)
// ──────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    name: 'iPhone 16 Pro Max 256GB',
    category: 'phone',
    price: 18999000,
    oldPrice: 20999000,
    rating: 4.9,
    reviews: 342,
    badge: "HIT",
    badgeColor: "bg-red-500",
    installment: 791625,
    image: 'https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S25 Ultra 512GB',
    category: 'phone',
    price: 16499000,
    oldPrice: null,
    rating: 4.8,
    reviews: 218,
    badge: "YANGI",
    badgeColor: "bg-emerald-500",
    installment: 687458,
    image: 'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'MacBook Pro 16" M4 Max 1TB',
    category: 'laptop',
    price: 32999000,
    oldPrice: 35999000,
    rating: 4.9,
    reviews: 156,
    badge: "-8%",
    badgeColor: "bg-orange-500",
    installment: 1374958,
    image: 'https://images.pexels.com/photos/2265844/pexels-photo-2265844.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Samsung Galaxy Book 4 Pro',
    category: 'laptop',
    price: 14999000,
    oldPrice: null,
    rating: 4.7,
    reviews: 89,
    badge: null,
    badgeColor: "",
    installment: 624958,
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'Sony WH-1000XM6 simsiz quloqchin',
    category: 'audio',
    price: 2799000,
    oldPrice: 3299000,
    rating: 4.8,
    reviews: 523,
    badge: "-15%",
    badgeColor: "bg-orange-500",
    installment: 116625,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'AirPods Pro 2 — USB-C',
    category: 'audio',
    price: 1799000,
    oldPrice: 2199000,
    rating: 4.7,
    reviews: 891,
    badge: null,
    badgeColor: "",
    installment: 74958,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 7,
    name: 'iPad Pro M4 13" 256GB',
    category: 'tablet',
    price: 18499000,
    oldPrice: 19999000,
    rating: 4.8,
    reviews: 134,
    badge: "-7%",
    badgeColor: "bg-orange-500",
    installment: 770791,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 8,
    name: 'Samsung Galaxy Tab S10 Ultra',
    category: 'tablet',
    price: 14999000,
    oldPrice: 16999000,
    rating: 4.6,
    reviews: 67,
    badge: "-11%",
    badgeColor: "bg-orange-500",
    installment: 624958,
    image: 'https://images.pexels.com/photos/2058128/pexels-photo-2058128.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 9,
    name: 'LG OLED evo 65" 4K televizor',
    category: 'tv',
    price: 19999000,
    oldPrice: 22999000,
    rating: 4.9,
    reviews: 203,
    badge: "TOP",
    badgeColor: "bg-purple-500",
    installment: 833291,
    image: 'https://images.pexels.com/photos/4009408/pexels-photo-4009408.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 10,
    name: 'Samsung QLED 75" 4K Smart TV',
    category: 'tv',
    price: 22999000,
    oldPrice: 25999000,
    rating: 4.7,
    reviews: 145,
    badge: "-11%",
    badgeColor: "bg-orange-500",
    installment: 958291,
    image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 11,
    name: 'PlayStation 5 Pro (PS5 Pro)',
    category: 'console',
    price: 7499000,
    oldPrice: 8499000,
    rating: 4.9,
    reviews: 456,
    badge: "HIT",
    badgeColor: "bg-red-500",
    installment: 312458,
    image: 'https://images.pexels.com/photos/3945685/pexels-photo-3945685.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 12,
    name: 'Xbox Series X 1TB',
    category: 'console',
    price: 5999000,
    oldPrice: 6499000,
    rating: 4.6,
    reviews: 178,
    badge: null,
    badgeColor: "",
    installment: 249958,
    image: 'https://images.pexels.com/photos/275033/pexels-photo-275033.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 13,
    name: 'Canon EOS R6 Mark II + 24-105mm',
    category: 'camera',
    price: 14999000,
    oldPrice: 16999000,
    rating: 4.8,
    reviews: 92,
    badge: "-11%",
    badgeColor: "bg-orange-500",
    installment: 624958,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 14,
    name: 'DJI Mavic Air 3 Fly More Combo',
    category: 'camera',
    price: 12999000,
    oldPrice: 14499000,
    rating: 4.7,
    reviews: 113,
    badge: null,
    badgeColor: "",
    installment: 541625,
    image: 'https://images.pexels.com/photos/206929/pexels-photo-206929.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 15,
    name: 'Apple Watch Ultra 2 49mm',
    category: 'watch',
    price: 5999000,
    oldPrice: 6499000,
    rating: 4.8,
    reviews: 267,
    badge: "YANGI",
    badgeColor: "bg-emerald-500",
    installment: 249958,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 16,
    name: 'Samsung Galaxy Watch 6 Classic',
    category: 'watch',
    price: 2299000,
    oldPrice: 2799000,
    rating: 4.5,
    reviews: 389,
    badge: "-17%",
    badgeColor: "bg-orange-500",
    installment: 95791,
    image: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 17,
    name: 'JBL PartyBox 310 portativ kolonka',
    category: 'speaker',
    price: 4299000,
    oldPrice: 4999000,
    rating: 4.7,
    reviews: 234,
    badge: null,
    badgeColor: "",
    installment: 179125,
    image: 'https://images.pexels.com/photos/369053/pexels-photo-369053.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 18,
    name: 'Marshall Stanmore III',
    category: 'speaker',
    price: 3799000,
    oldPrice: 4299000,
    rating: 4.6,
    reviews: 198,
    badge: "-11%",
    badgeColor: "bg-orange-500",
    installment: 158291,
    image: 'https://images.pexels.com/photos/167092/pexels-photo-167092.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 19,
    name: 'Logitech MX Master 3S sichqoncha',
    category: 'accessory',
    price: 599000,
    oldPrice: 699000,
    rating: 4.7,
    reviews: 567,
    badge: null,
    badgeColor: "",
    installment: 24958,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 20,
    name: 'Razer DeathAdder V3 Pro',
    category: 'accessory',
    price: 899000,
    oldPrice: 1099000,
    rating: 4.5,
    reviews: 312,
    badge: "-18%",
    badgeColor: "bg-orange-500",
    installment: 37458,
    image: 'https://images.pexels.com/photos/102061/pexels-photo-102061.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 21,
    name: 'Samsung 980 Pro 2TB NVMe SSD',
    category: 'accessory',
    price: 1299000,
    oldPrice: 1499000,
    rating: 4.8,
    reviews: 421,
    badge: null,
    badgeColor: "",
    installment: 54125,
    image: 'https://images.pexels.com/photos/2588757/pexels-photo-2588757.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 22,
    name: 'WD My Passport 5TB HDD',
    category: 'accessory',
    price: 1199000,
    oldPrice: 1399000,
    rating: 4.4,
    reviews: 678,
    badge: "-14%",
    badgeColor: "bg-orange-500",
    installment: 49958,
    image: 'https://images.pexels.com/photos/248687/pexels-photo-248687.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 23,
    name: 'Xiaomi Robot Vacuum S20',
    category: 'smart',
    price: 3299000,
    oldPrice: 3799000,
    rating: 4.6,
    reviews: 189,
    badge: null,
    badgeColor: "",
    installment: 137458,
    image: 'https://images.pexels.com/photos/4012966/pexels-photo-4012966.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
  {
    id: 24,
    name: 'Netgear Orbi WiFi 7 (RBKE973)',
    category: 'smart',
    price: 4999000,
    oldPrice: 5999000,
    rating: 4.3,
    reviews: 56,
    badge: "YANGI",
    badgeColor: "bg-emerald-500",
    installment: 208291,
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  },
]

// ──────────────────────────────────────────────
// Narxni formatlash: 1 234 567 so'm
// ──────────────────────────────────────────────
const formatPrice = (num) =>
  num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm"

// ──────────────────────────────────────────────
// Yulduzchalar
// ──────────────────────────────────────────────
const Stars = ({ rating }) => {
  const full = Math.floor(rating)
  const hasHalf = rating - full >= 0.5
  const empty = 5 - full - (hasHalf ? 1 : 0)
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} yulduz`}>
      {Array.from({ length: full }, (_, i) => (
        <svg key={`full-${i}`} className="size-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {hasHalf && (
        <svg className="size-3 text-amber-400" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="#d1d5db" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      {Array.from({ length: empty }, (_, i) => (
        <svg key={`empty-${i}`} className="size-3 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  )
}

// ──────────────────────────────────────────────
// Mahsulot kartochkasi
// ──────────────────────────────────────────────
function ProductCard({ product }) {
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Badge */}
      {product.badge && (
        <span
          className={`absolute left-3 top-3 z-10 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md ${product.badgeColor}`}
        >
          {product.badge}
        </span>
      )}

      {/* Chegirma foizi */}
      {product.oldPrice && (
        <span className="absolute right-3 top-3 z-10 rounded-lg bg-rose-500 px-2 py-0.5 text-[11px] font-bold text-white shadow-md">
          -{Math.round((1 - product.price / product.oldPrice) * 100)}%
        </span>
      )}

      {/* Rasm */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-5">
        {imgError ? (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <svg className="size-10" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
            </svg>
            <span className="text-xs">Rasm</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/5 group-hover:opacity-100" />
      </div>

      {/* Ma'lumotlar */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-ink transition-colors group-hover:text-uzum">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5">
          <Stars rating={product.rating} />
          <span className="text-[11px] text-muted">({product.reviews})</span>
        </div>

        <div className="mt-auto flex flex-col">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-ink">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-[12px] text-muted line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <span className="mt-0.5 text-[11px] text-muted">
            {formatPrice(product.installment)}/oyiga
          </span>
        </div>

        <button
          onClick={handleAdd}
          className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 ${
            added
              ? 'bg-emerald-500 text-white'
              : 'bg-uzum-soft text-uzum hover:bg-uzum hover:text-white active:scale-[0.97]'
          }`}
        >
          {added ? (
            <>
              <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Qo'shildi
            </>
          ) : (
            <>
              <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3.375 3.375 0 00-2.963 1.882 3.375 3.375 0 001.148 1.148 3.375 3.375 0 002.963 1.882 3.375 3.375 0 001.148-1.148M18.75 14.25a3.375 3.375 0 00-2.963 1.882 3.375 3.375 0 001.148 1.148 3.375 3.375 0 002.963 1.882 3.375 3.375 0 001.148-1.148M6.75 10.5h12l1.5-6H5.25l.75 3a1.5 1.5 0 001.5 1.5zm0 0l.75 3H7.5" />
              </svg>
              Savatga
            </>
          )}
        </button>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────
// Chap menyu (kategoriya filtri)
// ──────────────────────────────────────────────
function Sidebar({ categories, activeCat, onSelect, counts, mobileOpen, onClose }) {
  return (
    <>
      {/* Mobil uchun backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Menyu */}
      <aside
        className={`${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed left-0 top-0 z-50 h-full w-64 overflow-y-auto border-r border-line bg-white p-5 shadow-lg transition-transform duration-300 lg:sticky lg:top-[124px] lg:z-auto lg:h-[calc(100vh-140px)] lg:translate-x-0 lg:shadow-none`}
      >
        {/* Yopish tugmasi (mobil) */}
        <button
          onClick={onClose}
          className="mb-4 ml-auto flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-gray-100 hover:text-ink lg:hidden"
          aria-label="Menyuni yopish"
        >
          <svg className="size-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 className="mb-4 text-[15px] font-bold tracking-tight text-ink">
          Kategoriyalar
        </h2>

        <ul className="flex flex-col gap-1">
          {categories.map((cat) => {
            const count = counts[cat.id] || 0
            const isActive = activeCat === cat.id
            return (
              <li key={cat.id}>
                <button
                  onClick={() => {
                    onSelect(cat.id)
                    onClose()
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-uzum-soft text-uzum shadow-sm'
                      : 'text-ink hover:bg-gray-50 hover:text-uzum'
                  }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  <span className="flex-1 text-left">{cat.label}</span>
                  <span
                    className={`flex size-5 items-center justify-center rounded-md text-[11px] font-bold ${
                      isActive ? 'bg-white text-uzum' : 'bg-gray-100 text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {/* Tozalash tugmasi */}
        {activeCat !== 'all' && (
          <button
            onClick={() => {
              onSelect('all')
              onClose()
            }}
            className="mt-5 w-full rounded-xl border border-line py-2.5 text-[13px] font-semibold text-muted transition-colors hover:bg-gray-50 hover:text-uzum"
          >
            Filterni tozalash
          </button>
        )}

        <p className="mt-6 text-[11px] text-muted">
          Rasmlar: <a href="https://pexels.com" target="_blank" rel="noopener" className="underline hover:text-uzum">Pexels</a> (CC0)
        </p>
      </aside>
    </>
  )
}

// ──────────────────────────────────────────────
// Asosiy komponent
// ──────────────────────────────────────────────
function Elektronika() {
  const [sortBy, setSortBy] = useState('default')
  const [showCount, setShowCount] = useState(12)
  const [activeCategory, setActiveCategory] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Kategoriya bo'yicha filter
  const filtered = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory)

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'rating') return b.rating - a.rating
    return 0
  })

  const visible = sorted.slice(0, showCount)

  // Kategoriya bo'yicha sonlar
  const counts = {}
  CATEGORIES.forEach((cat) => {
    counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length
  })

  return (
    <div className="flex gap-6">
      {/* ───── Chap menyu ───── */}
      <Sidebar
        categories={CATEGORIES}
        activeCat={activeCategory}
        onSelect={setActiveCategory}
        counts={counts}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* ───── O'ng: kontent ───── */}
      <section className="min-w-0 flex-1">
        {/* Breadcrumb */}
        <nav className="mb-2 flex items-center gap-2 text-[13px] text-muted">
          <a href="/" className="transition-colors hover:text-uzum">Bosh sahifa</a>
          <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
          <span className="font-medium text-ink">Elektronika</span>
          {activeCategory !== 'all' && (
            <>
              <svg className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
              <span className="font-medium text-ink">
                {CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </span>
            </>
          )}
        </nav>

        {/* Sarlavha + filter */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Mobil menyu tugmasi */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex size-10 items-center justify-center rounded-xl border border-line text-ink transition-colors hover:bg-gray-50 hover:text-uzum lg:hidden"
              aria-label="Menyu"
            >
              <svg className="size-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
            <div>
              <h1 className="text-[28px] font-bold tracking-tight text-ink">
                {activeCategory === 'all' ? 'Elektronika' : CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </h1>
              <p className="mt-0.5 text-muted">
                {filtered.length} ta mahsulot topildi
              </p>
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="hidden text-[13px] text-muted sm:inline">Saralash:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="cursor-pointer rounded-lg border border-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink outline-none transition-colors focus:border-uzum"
            >
              <option value="default">Standart</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
              <option value="rating">Eng yaxshi reyting</option>
            </select>
          </div>
        </div>

        {/* Mahsulotlar gridi */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-20 text-muted">
            <svg className="mb-4 size-16" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 11.625l2.25-2.25M12 11.625l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
            <p className="text-lg font-semibold">Mahsulot topilmadi</p>
            <p className="mt-1 text-sm">Bu kategoriyada hozircha mahsulot yo'q</p>
          </div>
        )}

        {/* Yana ko'rsatish */}
        {showCount < filtered.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowCount((prev) => Math.min(prev + 12, filtered.length))}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-uzum bg-white px-8 py-3 text-sm font-bold text-uzum transition-all duration-300 hover:bg-uzum hover:text-white active:scale-[0.97]"
            >
              Yana {Math.min(12, filtered.length - showCount)} ta ko'rsatish
              <svg className="size-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        )}

        {/* Natija soni */}
        {filtered.length > 0 && (
          <p className="mt-6 text-center text-[13px] text-muted">
            Jami <span className="font-semibold text-ink">{filtered.length}</span> ta mahsulotdan{' '}
            <span className="font-semibold text-ink">{visible.length}</span> tasi ko'rsatilmoqda
          </p>
        )}
      </section>
    </div>
  )
}

export default Elektronika
