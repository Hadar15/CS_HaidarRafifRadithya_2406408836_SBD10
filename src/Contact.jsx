import React from 'react';

function Contact() {
  return (
    <section className="bg-white rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-gray-100 p-8 max-w-2xl mx-auto animate-fade-in relative overflow-hidden">
      {/* Dekorasi Background */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      
      <div className="relative z-10">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">Hubungi Saya</h2>
        <p className="text-center text-gray-500 mb-8 font-medium text-sm">Silakan tinggalkan pesan melalui formulir di bawah ini.</p>
        
        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          alert("Pesan berhasil dikirim! (Demo)");
        }}>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Nama Lengkap</label>
            <input 
              type="text" 
              required
              className="w-full border border-gray-200 bg-gray-50 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" 
              placeholder="Masukkan nama Anda..." 
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Alamat Email</label>
            <input 
              type="email" 
              required
              className="w-full border border-gray-200 bg-gray-50 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition" 
              placeholder="nama@email.com" 
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Pesan Bebas</label>
            <textarea 
              rows="4" 
              required
              className="w-full border border-gray-200 bg-gray-50 px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none" 
              placeholder="Tulis apa yang ingin Anda sampaikan di sini..."
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition shadow-md shadow-blue-200/50 mt-4 active:scale-[0.98]"
          >
            Kirim Pesan Sekarang
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;