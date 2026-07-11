/**
 * UMUMIY FAYL — bu faylni hech kim yolg'iz o'zgartirmaydi!
 * Bu yerda barcha sahifalar (routelar) ulangan. Har bir sahifaning egasi:
 *   /category/mebel            → Mebel.jsx          → Zafar
 *   /category/elektronika      → Elektronika.jsx    → Shahriyor
 *   /category/kiyim            → Kiyim.jsx          → Saidazim
 *   /category/poyabzallar      → Poyabzallar.jsx    → Mirzohid
 *   /category/turizm-baliq-ovi → Turizm.jsx         → Akbar
 *   /category/maishiy-texnika  → MaishiyTexnika.jsx → Yusuf
 * Bosh sahifa (/) — umumiy landing sahifa.
 * Batafsil: VAZIFALAR.md
 */
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Mebel from './pages/Mebel'
import Elektronika from './pages/Elektronika'
import Kiyim from './pages/Kiyim'
import Poyabzallar from './pages/Poyabzallar'
import Turizm from './pages/Turizm'
import MaishiyTexnika from './pages/MaishiyTexnika'
import Placeholder from './pages/Placeholder'

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1400px] px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/mebel" element={<Mebel />} />
          <Route path="/category/elektronika" element={<Elektronika />} />
          <Route path="/category/kiyim" element={<Kiyim />} />
          <Route path="/category/poyabzallar" element={<Poyabzallar />} />
          <Route path="/category/turizm-baliq-ovi" element={<Turizm />} />
          <Route path="/category/maishiy-texnika" element={<MaishiyTexnika />} />
          <Route path="*" element={<Placeholder title="Sahifa topilmadi (404)" />} />
        </Routes>
      </main>
    </>
  )
}

export default App
