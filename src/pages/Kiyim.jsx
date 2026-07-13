import React, { useState } from 'react';

// Mahsulotlar bazasi
const clothingProducts = [
  {
    id: 1,
    title: "Ayollar uchun printli futbolka, sport uslubida, kalta",
    price: 15000,
    oldPrice: 120000,
    monthlyPrice: "1 875 so'm/oyiga",
    rating: 5.0,
    reviews: 1,
    isHit: true,
    btnText: "Savatga",
    category: "ayollar",
    image: "https://images.uzum.uz/d92jnnrsv8vnuj12gsp0/t_product_540_high.jpg"
  },
  {
    id: 2,
    title: "Erkaklar uchun trikotaj sviter, Polo Ralph Lauren uslubida",
    price: 269000,
    oldPrice: 600000,
    monthlyPrice: "32 277 so'm/oyiga",
    rating: 4.8,
    reviews: 45,
    isHit: false,
    btnText: "Savatga",
    category: "erkaklar",
    image: "https://images.uzum.uz/d46u2klv2sjo4rvh1930/t_product_540_high.jpg"
  },
  {
    id: 3,
    title: "Ayollar leopard printli stringi, elastik va qulay",
    price: 23000,
    oldPrice: 50000,
    monthlyPrice: "2 760 so'm/oyiga",
    rating: 4.7,
    reviews: 11,
    isHit: false,
    btnText: "Savatga",
    category: "ayollar",
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?q=80&w=500"
  },
  {
    id: 4,
    title: "Himoyalovchi dubulg'a-shlem kiyim bolalar uchun, yumshoq",
    price: 52990,
    oldPrice: 150000,
    monthlyPrice: "6 359 so'm/oyiga",
    rating: 4.9,
    reviews: 48,
    isHit: true,
    btnText: "Savatga",
    category: "bolalar",
    image: "https://images.uzum.uz/d8vt9049g1ku9j5eaof0/t_product_540_high.jpg"
  },
  {
    id: 5,
    title: "Erkaklar uchun oq klassik ko'ylak, uzun yengli, paxta",
    price: 280000,
    oldPrice: 500000,
    monthlyPrice: "33 600 so'm/oyiga",
    rating: 5.0,
    reviews: 8,
    isHit: false,
    btnText: "Savatga",
    category: "erkaklar",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=500"
  },
  {
    id: 6,
    title: "Qizlar uchun yozgi shim va futbolka to'plami, Denim",
    price: 115000,
    oldPrice: 230000,
    monthlyPrice: "13 800 so'm/oyiga",
    rating: 4.6,
    reviews: 14,
    isHit: false,
    btnText: "Sinfdosh",
    category: "bolalar",
    image: "https://images.uzum.uz/d94j59a1146phmqi7vng/t_product_540_high.jpg"
  },
  {
    id: 7,
    title: "Futbolka erkaklar uchun oversize, qora rangli minimalizm",
    price: 69000,
    oldPrice: 150000,
    monthlyPrice: "8 280 so'm/oyiga",
    rating: 4.8,
    reviews: 112,
    isHit: false,
    btnText: "Savatga",
    category: "erkaklar",
    image: "https://images.uzum.uz/d85lmb49g1ktqmlnq830/t_product_540_high.jpg"
  },
  {
    id: 8,
    title: "Ayollar uchun qora sport brayer va shorti to'plami",
    price: 65000,
    oldPrice: 130000,
    monthlyPrice: "7 800 so'm/oyiga",
    rating: 4.5,
    reviews: 21,
    isHit: false,
    btnText: "Savatga",
    category: "ayollar",
    image: "https://images.uzum.uz/d3s8eruj76ovgfnup2t0/t_product_540_high.jpg"
  },
  {
    id: 9,
    title: "Erkaklar polo futbolkasi, to'q ko'k rangli, klassik model",
    price: 95000,
    oldPrice: 200000,
    monthlyPrice: "11 400 so'm/oyiga",
    rating: 4.9,
    reviews: 74,
    isHit: false,
    btnText: "Bir tugma",
    category: "erkaklar",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=500"
  },
  {
    id: 10,
    title: "Erkaklar sport maykasi, qora rangli, qulay mato",
    price: 45000,
    oldPrice: 90000,
    monthlyPrice: "5 400 so'm/oyiga",
    rating: 4.4,
    reviews: 19,
    isHit: false,
    btnText: "Bir tugma",
    category: "erkaklar",
    image: "https://images.uzum.uz/d8upk021146phmqfmibg/t_product_540_high.jpg"
  },
  {
    id: 11,
    title: "Yozgi yengil erkaklar ko'ylagi, ustki kiyim sifatida",
    price: 139000,
    oldPrice: 300000,
    monthlyPrice: "16 680 so'm/oyiga",
    rating: 4.8,
    reviews: 33,
    isHit: false,
    btnText: "Savatga",
    category: "erkaklar",
    image: "https://images.uzum.uz/d90cbd3sv8vnuj11f0e0/t_product_540_high.jpg"
  },
  {
    id: 12,
    title: "Ayollar uchun yozgi ko'k kalta ko'ylak, yengil",
    price: 85000,
    oldPrice: 180000,
    monthlyPrice: "10 200 so'm/oyiga",
    rating: 4.7,
    reviews: 25,
    isHit: false,
    btnText: "Bir tugma",
    category: "ayollar",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500"
  },
  {
    id: 13,
    title: "Erkaklar uy kiyimlari to'plami, shoyi matodan, ko'k",
    price: 250000,
    oldPrice: 500000,
    monthlyPrice: "30 000 so'm/oyiga",
    rating: 5.0,
    reviews: 4,
    isHit: true,
    btnText: "Bir tugma",
    category: "erkaklar",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=500"
  },
  {
    id: 14,
    title: "Chaqaloqlar uchun issiq kombinezon, to'qilgan, oq rangli",
    price: 79000,
    oldPrice: 160000,
    monthlyPrice: "9 480 so'm/oyiga",
    rating: 4.9,
    reviews: 125,
    isHit: false,
    btnText: "Savatga",
    category: "bolalar",
    image: "https://images.uzum.uz/d1od1509oh61u9a44rng/t_product_540_high.jpg"
  },
  {
    id: 15,
    title: "Ayollar uchun ochiq qizil rangli kechki libos, to'rli",
    price: 189000,
    oldPrice: 400000,
    monthlyPrice: "22 680 so'm/oyiga",
    rating: 4.6,
    reviews: 17,
    isHit: false,
    btnText: "Savatga",
    category: "ayollar",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=500"
  },
  {
    id: 16,
    title: "Ayollar yozgi keng shim va ko'ylak to'plami, kulrang",
    price: 119000,
    oldPrice: 250000,
    monthlyPrice: "14 280 so'm/oyiga",
    rating: 4.8,
    reviews: 62,
    isHit: true,
    btnText: "Savatga",
    category: "ayollar",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500"
  }
];

const Kiyim = () => {
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const handleButtonClick = (id) => {
    if (!cart.includes(id)) {
      setCart([...cart, id]);
    }
  };

  const selectCategory = (category) => {
    if (activeCategory === category) {
      setActiveCategory(null); // O'sha bosilgan bo'lsa qayta bosganda hamma narsa ochiladi
    } else {
      setActiveCategory(category);
    }
  };

  const filteredProducts = activeCategory 
    ? clothingProducts.filter(p => p.category === activeCategory)
    : clothingProducts;

  return (
    <div className="bg-white text-slate-900 min-h-screen font-sans antialiased selection:bg-violet-200">
      <div className="max-w-[1240px] mx-auto px-4 py-6 flex gap-6">
        
        {/* ================= CHAP TOMONDAGI TO'LIQ FILTRLAR PANELI ================= */}
        <aside className="w-[240px] shrink-0 hidden md:block select-none text-[12px] text-slate-700 space-y-5">
          
          {/* Turkumlar bo'limi */}
          <div>
            <div 
              onClick={() => setActiveCategory(null)} 
              className="text-sm font-semibold mb-4 text-slate-500 cursor-pointer hover:text-slate-900 flex items-center gap-1"
            >
              <span>‹</span> Barcha turkumlar
            </div>
            <div className="font-bold text-sm mb-3 bg-slate-100 p-2 rounded text-slate-800">Kiyim</div>
            
            <ul className="space-y-2.5 pl-3 text-slate-600">
              <li 
                onClick={() => selectCategory("ayollar")} 
                className={`cursor-pointer transition-all ${activeCategory === "ayollar" ? "text-violet-700 font-bold underline" : "hover:text-violet-700"}`}
              >
                Ayollar kiyimi
              </li>
              <li 
                onClick={() => selectCategory("erkaklar")} 
                className={`cursor-pointer transition-all ${activeCategory === "erkaklar" ? "text-violet-700 font-bold underline" : "hover:text-violet-700"}`}
              >
                Erkaklar kiyimi
              </li>
              <li 
                onClick={() => selectCategory("bolalar")} 
                className={`cursor-pointer transition-all ${activeCategory === "bolalar" ? "text-violet-700 font-bold underline" : "hover:text-violet-700"}`}
              >
                Bolalar kiyimi
              </li>
              <li className="text-slate-400 cursor-pointer hover:text-violet-700">O'g'il bolalar uchun kiyimlar</li>
              <li className="text-slate-400 cursor-pointer hover:text-violet-700">Yangi tug'ilgan chaqaloqlar uchun kiyimlar</li>
            </ul>
          </div>

          <hr className="border-slate-100" />

          {/* Narx filtri */}
          <div>
            <h4 className="font-bold text-slate-800 mb-3 text-[13px]">Narx, baho, so'm</h4>
            <div className="flex gap-2 mb-3">
              <input type="text" placeholder="dan 150" className="w-full p-2 border border-slate-200 rounded focus:outline-none focus:border-violet-600 bg-white" />
              <input type="text" placeholder="gacha 10 000 000" className="w-full p-2 border border-slate-200 rounded focus:outline-none focus:border-violet-600 bg-white" />
            </div>
            <div className="relative w-full h-1 bg-slate-200 rounded">
              <div className="absolute left-2 right-4 h-full bg-violet-600 rounded"></div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-violet-600 rounded-full cursor-pointer"></div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-violet-600 rounded-full cursor-pointer"></div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 1. MAVSUM FILTRI */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2.5 text-[13px]">Mavsum</h4>
            <div className="space-y-2">
              {["Bahor", "Qish", "Yoz", "Kuz"].map((season) => (
                <label key={season} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span>{season}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 2. RANG FILTRI */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2.5 text-[13px]">Rang</h4>
            <div className="space-y-2">
              {[
                { name: "Jigarrang", color: "bg-[#7A5C51]" },
                { name: "Qizil", color: "bg-[#E52E2E]" },
                { name: "Yashil", color: "bg-[#4CD964]" },
                { name: "Xaki", color: "bg-[#8F8F75]" },
                { name: "Binafsharang", color: "bg-[#783CBD]" },
                { name: "Pushti", color: "bg-[#FF8da1]" },
              ].map((item) => (
                <label key={item.name} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span className={`w-4 h-4 rounded-full ${item.color} border border-black/10 inline-block shrink-0`}></span>
                  <span>{item.name}</span>
                </label>
              ))}
            </div>
            <button className="text-slate-400 font-medium hover:text-slate-600 mt-2 block pl-0.5">Yana 16</button>
          </div>

          <hr className="border-slate-100" />

          {/* 3. O'LCHAMI (RAZMERI) FILTRI */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2.5 text-[13px]">O'lchami (razmeri)</h4>
            <div className="space-y-2">
              {["32", "34", "36", "38", "M/L", "4XL"].map((size) => (
                <label key={size} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span>{size}</span>
                </label>
              ))}
            </div>
            <button className="text-slate-400 font-medium hover:text-slate-600 mt-2 block border-b border-dashed border-slate-300 pb-0.5 w-max">Yana 30</button>
          </div>

          <hr className="border-slate-100" />

          {/* 4. BREND FILTRI */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2.5 text-[13px]">Brend</h4>
            <div className="space-y-2">
              {["ASIYAT", "Athlex", "Bigdari", "DreamBrand", "Dynamo", "Fierce"].map((brand) => (
                <label key={brand} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
            <button className="text-slate-400 font-medium hover:text-slate-600 mt-2 block">Yana 575</button>
          </div>

          <hr className="border-slate-100" />

          {/* 5. YOSHGA QARAB FILTR */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2 text-[13px] leading-tight">Yoshga qarab bolalar kiymining o'lchamlari</h4>
            <div className="space-y-2 mt-2">
              {["0-1 oy", "2 oy", "3 oy", "6 oy", "9 oy", "12 oy"].map((age) => (
                <label key={age} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span>{age}</span>
                </label>
              ))}
            </div>
            <button className="text-slate-400 font-medium hover:text-slate-600 mt-2 block">Yana 20</button>
          </div>

          <hr className="border-slate-100" />

          {/* 6. ASOSIY MATERIAL FILTRI */}
          <div>
            <h4 className="font-bold text-slate-800 mb-2.5 text-[13px]">Asosiy material</h4>
            <div className="space-y-2">
              {["Kalta", "Alpaka", "Angora", "Atlas", "Asetat", "Akril"].map((material) => (
                <label key={material} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900">
                  <input type="checkbox" className="w-4 h-4 rounded text-violet-600 border-slate-300 focus:ring-violet-500 cursor-pointer" />
                  <span>{material}</span>
                </label>
              ))}
            </div>
            <button className="text-slate-400 font-medium hover:text-slate-600 mt-2 block border-b border-dashed border-slate-300 pb-0.5 w-max">Yana 52</button>
          </div>
        </aside>

        {/* ================= O'NG TOMONDAGI MAHSULOTLAR PANELI ================= */}
        <main className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">
            {activeCategory === "ayollar" && "Ayollar kiyimi"}
            {activeCategory === "erkaklar" && "Erkaklar kiyimi"}
            {activeCategory === "bolalar" && "Bolalar kiyimi"}
            {!activeCategory && "Kiyim"}
          </h1>
          <p className="text-xs text-slate-400 mb-4">{filteredProducts.length} ta mahsulot ko'rsatilmoqda</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <button onClick={() => selectCategory("ayollar")} className={`text-[12px] px-3 py-1.5 rounded-md font-medium transition border ${activeCategory === "ayollar" ? 'bg-violet-600 text-white' : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100'}`}>
              Ayolar uchun ichki kiyim
            </button>
            <button onClick={() => selectCategory("erkaklar")} className={`text-[12px] px-3 py-1.5 rounded-md font-medium transition border ${activeCategory === "erkaklar" ? 'bg-violet-600 text-white' : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100'}`}>
              Erkaklar uchun shimlar va jinsi
            </button>
          </div>

          <div className="text-xs text-slate-500 mb-5 flex justify-between items-center border-b border-slate-100 pb-3">
            <span>Saralash tartibi: <strong className="text-slate-800 cursor-pointer font-semibold">Ommabop ▾</strong></span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-7">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group relative flex flex-col justify-between rounded-xl overflow-hidden bg-white border border-transparent hover:shadow-xl p-2 transition-all duration-300">
                
                <div className="relative aspect-[3/4] bg-slate-50 rounded-lg overflow-hidden mb-2">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]" />
                  
                  {product.isHit && (
                    <span className="absolute top-2 left-2 bg-violet-600 text-[9px] text-white font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                      Xit
                    </span>
                  )}

                  <button 
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-2 right-2 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition active:scale-90"
                  >
                    <svg className={`w-3.5 h-3.5 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col flex-1 px-1">
                  <div className="mb-1">
                    <span className="text-slate-400 text-[10px] line-through block leading-none mb-0.5">
                      {product.oldPrice.toLocaleString('uz-UZ')}
                    </span>
                    <span className="text-slate-900 font-bold text-[14px] block leading-none">
                      {product.price.toLocaleString('uz-UZ')} so'm
                    </span>
                  </div>

                  <div className="inline-block bg-yellow-300 text-slate-900 text-[9px] font-bold px-1.5 py-0.5 rounded w-max my-1.5">
                    {product.monthlyPrice}
                  </div>

                  <h3 className="text-[11px] text-slate-700 line-clamp-2 leading-tight font-normal mb-1.5 h-7 group-hover:text-violet-700 cursor-pointer">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mb-3">
                    <span className="text-amber-400 text-xs">★</span>
                    <span className="text-slate-600 font-medium">{product.rating}</span>
                    <span>({product.reviews} sharh)</span>
                  </div>

                  <div className="mt-auto pt-1">
                    <button 
                      onClick={() => handleButtonClick(product.id)}
                      className={`w-full text-xs font-medium py-2 px-4 rounded-lg transition-all duration-200 active:scale-95 ${
                        cart.includes(product.id)
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'bg-violet-600 hover:bg-violet-700 text-white'
                      }`}
                    >
                      {cart.includes(product.id) ? "✓ Qo'shildi" : product.btnText}
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
};

export default Kiyim;