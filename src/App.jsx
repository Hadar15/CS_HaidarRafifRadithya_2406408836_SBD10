import React, { useState, useEffect } from 'react';
import AboutMe from './AboutMe';
import Contact from './Contact';

const response = {
  page: 1,
  results: [
    {
      id: 1,
      title: "Zhangjiajie National Park",
      body: "Taman nasional di China adalah tempat film avatar dan saya mengunjunginya ketika summer tahun 2025",
      image: "https://images.unsplash.com/photo-1527684651001-731c474cb421?w=600&q=80",
    },
    {
      id: 2,
      title: "Chongqing",
      body: "Kota yang dibangun di antara pegunungan dan di perbukitan yang sangat khas dengan bangunan unik beserta spicy hotpot khas Chongqing yang sudah pernah saya coba",
      image: "https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=600&q=80",
    },
    {
      id: 3,
      title: "Hagia Sophia",
      body: "Salah satu bangunan bersejarah yang ada di Istanbul yang awalanya berupa gereja dan diubah jadi masjid.",
      image: "https://images.unsplash.com/photo-1541426062085-74dc25bbbbfe?w=600&q=80",
    },
    {
      id: 4,
      title: "Uludag, Turkey",
      body: "Pegunungan di daerah Turki yang berisi salju pada musim dingin dengan pemandangan kota bursa.",
      image: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=600&q=80",
    },
    {
      id: 5,
      title: "Mekkah",
      body: "Kota suci umat Muslim tempat berdirinya Ka'bah yang digunakan untuk beribadah.",
      image: "https://images.unsplash.com/photo-1565552643952-b50def9ba4b4?w=600&q=80",
    },
    {
      id: 6,
      title: "Labuan Bajo",
      body: "Destinasi yang khas dengan sailing dan pemandangan bawah laut maupun pulau kecil yang terdapat komodo di dalamnya.",
      image: "https://images.unsplash.com/photo-1598516084042-3e2b2024dbbb?w=600&q=80",
    }
  ],
};

function App() {
  const [liter, setLiter] = useState(0);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    if (liter > 0 && liter % 10 === 0) {
      alert(`${liter} is divisible by 10`);
    }
  }, [liter]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-800">
      
      {/* ---------- NAVBAR --------- */}
      <nav className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-10 w-full">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="font-bold text-xl tracking-wide">2406408836</div>
          
          <ul className="flex space-x-6 font-medium">
            <li>
              <button 
                onClick={() => setCurrentPage('home')} 
                className={`hover:text-blue-200 transition pb-1 border-b-2 ${currentPage === 'home' ? 'border-white' : 'border-transparent'}`}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => setCurrentPage('about')} 
                className={`hover:text-blue-200 transition pb-1 border-b-2 ${currentPage === 'about' ? 'border-white' : 'border-transparent'}`}
              >
                About me
              </button>
            </li>
            <li>
              <button 
                onClick={() => setCurrentPage('contact')} 
                className={`hover:text-blue-200 transition pb-1 border-b-2 ${currentPage === 'contact' ? 'border-white' : 'border-transparent'}`}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* ---------- MAIN CONTENT --------- */}
      <main className="container mx-auto p-6 md:p-10 flex-1">
        
        {/* HALAMAN: HOME */}
        {currentPage === 'home' && (
          <div className="space-y-10">
          
            <section className="bg-white rounded p-6 shadow-sm border border-gray-300 max-w-2xl mx-auto">
              <h2 className="text-xl font-bold mb-4 text-gray-800 text-center uppercase tracking-wide">
                Counter Demo <br/> <span className="text-sm font-normal normal-case text-gray-500">(Total Harga Pertamax)</span>
              </h2>
              
              <div className="mb-6 bg-gray-50 px-6 py-5 border border-gray-200 text-center">
                <p className="mb-2 text-gray-800 text-4xl font-bold">{liter} <span className="text-xl font-normal">Liter</span></p>
                <div className="mt-3">
                  <p className="text-gray-900 bg-yellow-100 inline-block px-4 py-1 border border-yellow-300 font-semibold text-lg">
                    Total: Rp {(liter * 12400).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Tombol yang lebih klasik/old tapi tetap rapi UXnya */}
              <div className="flex gap-3 w-full justify-center text-lg mt-2">
                <button 
                  onClick={() => setLiter(liter - 1)} 
                  disabled={liter <= 0}
                  className="bg-blue-600 hover:bg-blue-700 text-white w-20 h-10 rounded font-semibold disabled:opacity-50 disabled:bg-gray-400 transition"
                >
                  -
                </button>
                <button 
                  onClick={() => setLiter(0)} 
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 h-10 rounded font-semibold transition"
                >
                  Reset
                </button>
                <button 
                  onClick={() => setLiter(liter + 1)} 
                  className="bg-blue-600 hover:bg-blue-700 text-white w-20 h-10 rounded font-semibold transition"
                >
                  +
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Wisata yang Pernah Dikunjungi</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {response.results.map((post) => (
                  <div key={post.id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-48 object-cover border-b border-gray-100"
                    />
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-2 text-gray-900 capitalize leading-snug">{post.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{post.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* HALAMAN: ABOUT ME (Komponen Terpisah) */}
        {currentPage === 'about' && <AboutMe setCurrentPage={setCurrentPage} />}

        {/* HALAMAN: CONTACT (Komponen Terpisah) */}
        {currentPage === 'contact' && <Contact />}

      </main>
      
      {/* ---------- FOOTER --------- */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-auto w-full text-sm">
        <p className="font-semibold text-white">082114267381</p>
      </footer>
    </div>
  );
}

export default App;