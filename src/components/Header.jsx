/**
 * UMUMIY FAYL — Header hamma sahifada ko'rinadi, shuning uchun uni
 * hech kim yolg'iz o'zgartirmaydi. O'zgartirish kerak bo'lsa, jamoa bilan kelishiladi.
 *
 * Headerda faqat 6 ta kategoriya linki bor — har birining o'z egasi:
 *   Mebel                        → Zafar
 *   Elektronika                  → Shahriyor
 *   Kiyim                        → Saidazim
 *   Poyabzallar                  → Mirzohid
 *   Turizm, baliq ovi va ovchilik → Akbar
 *   Maishiy texnika              → Yusuf
 */
import { Link, NavLink } from 'react-router-dom'

const CATEGORIES = [
  { label: 'Mebel', slug: 'mebel', owner: 'Zafar' },
  { label: 'Elektronika', slug: 'elektronika', owner: 'Shahriyor' },
  { label: 'Kiyim', slug: 'kiyim', owner: 'Saidazim' },
  { label: 'Poyabzallar', slug: 'poyabzallar', owner: 'Mirzohid' },
  { label: 'Turizm, baliq ovi va ovchilik', slug: 'turizm-baliq-ovi', owner: 'Akbar' },
  { label: 'Maishiy texnika', slug: 'maishiy-texnika', owner: 'Yusuf' },
]

const Logo = () => (
  <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Uzum Market bosh sahifa">
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M33 14c3.5 4 3 12-2 16.5S17.5 35 12 32 3.5 21.5 7 14 20 3.5 26 6.5c3 1.5 5 4.5 7 7.5Z"
        fill="#FFFF00"
      />
      <circle cx="20" cy="20" r="12.5" fill="none" stroke="#7000FF" strokeWidth="5" />
      <path
        d="M15.5 14v6.5a4.5 4.5 0 0 0 9 0V14"
        fill="none"
        stroke="#7000FF"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
    <span className="whitespace-nowrap text-[26px] font-medium tracking-tight text-uzum max-[820px]:hidden">
      uzum <strong className="font-extrabold">market</strong>
    </span>
  </Link>
)

function Header() {
  return (
    <header className="sticky top-0 z-[100] border-b border-line bg-white">
      {/* ===== Main bar: logo ===== */}
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center gap-6 px-6 max-[820px]:h-16 max-[820px]:gap-3.5">
        <Logo />
      </div>

      {/* ===== Kategoriyalar ===== */}
      <div className="border-t border-line">
        <nav
          className="mx-auto flex h-12 max-w-[1400px] items-center gap-7 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Turkumlar"
        >
          {CATEGORIES.map((cat) => (
            <NavLink
              key={cat.slug}
              to={`/category/${cat.slug}`}
              title={`Bu sahifani ${cat.owner} qiladi`}
              className={({ isActive }) =>
                `flex shrink-0 cursor-pointer items-center gap-[5px] whitespace-nowrap text-[14.5px] transition-colors hover:text-uzum ${
                  isActive ? 'font-semibold text-uzum' : 'text-ink'
                }`
              }
            >
              {cat.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
