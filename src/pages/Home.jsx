/**
 * UMUMIY FAYL — bosh sahifa (landing). Bu faylni hech kim yolg'iz o'zgartirmaydi.
 * Har bir o'quvchi o'z kategoriya sahifasida ishlaydi (kartochkalarga qarang).
 */
import { Link } from 'react-router-dom'

const TEAM = [
  { name: 'Zafar', label: 'Mebel', slug: 'mebel', color: 'bg-rose-100 text-rose-700' },
  { name: 'Shahriyor', label: 'Elektronika', slug: 'elektronika', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Saidazim', label: 'Kiyim', slug: 'kiyim', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Mirzohid', label: 'Poyabzallar', slug: 'poyabzallar', color: 'bg-violet-100 text-violet-700' },
  { name: 'Akbar', label: 'Turizm, baliq ovi va ovchilik', slug: 'turizm-baliq-ovi', color: 'bg-sky-100 text-sky-700' },
  { name: 'Yusuf', label: 'Maishiy texnika', slug: 'maishiy-texnika', color: 'bg-amber-100 text-amber-700' },
]

function Home() {
  return (
    <section>
      <h1 className="mb-3 text-[28px] font-bold text-ink">Bosh sahifa</h1>
      <p className="mb-8 text-muted">
        Header'dagi kategoriya linklarini bosing — har bir sahifani bitta o'quvchi qiladi:
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((item) => (
          <Link
            key={item.slug}
            to={`/category/${item.slug}`}
            className="rounded-2xl border border-line p-6 transition-shadow hover:shadow-lg"
          >
            <h2 className="mb-2 text-lg font-bold text-ink">{item.label}</h2>
            <span className={`inline-block rounded-lg px-3 py-1.5 text-sm font-bold ${item.color}`}>
              👨‍💻 {item.name} qiladi
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Home
