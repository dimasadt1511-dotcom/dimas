export default function Contact() {
  return (
    // Gunakan latar belakang yang sangat gelap (Dark Mode)
    <section id="contact" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      
      {/* Detail dekoratif: Garis pemisah atau aksen cahaya halus di atas */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/4 h-px bg-indigo-600/50" />
      
      <div className="container mx-auto max-w-2xl px-6 text-center z-10 relative">
        
        {/* Judul dengan aksen gradient */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Hubungi Saya
        </h2>
        
        {/* Deskripsi */}
        <p className="text-lg text-gray-400 mb-10 leading-relaxed">
          Tertarik bekerja sama dalam sebuah proyek, berkolaborasi, atau hanya ingin diskusi santai tentang pengembangan web? Jangan ragu untuk sampaikan pesan Anda!
        </p>
        
        {/* Tombol CTA dengan warna aksen Indigo */}
        <a 
          href="mailto:emailkamu@gmail.com" 
          className="inline-flex items-center bg-indigo-600 text-white font-bold text-lg px-8 py-3 rounded-full shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 hover:scale-105 transition-all duration-300"
        >
          Kirim Email Sekarang
          {/* SVG Arrow/Icon (Opsional) */}
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </a>
        
        {/* Kontak Alternatif (Opsional) */}
        <div className="mt-12 text-sm text-gray-500">
          Atau temukan saya di:
          <p className="mt-2 space-x-4">
            <a href="#" className="hover:text-indigo-400 transition">LinkedIn</a>
            <span className="text-gray-600">|</span>
            <a href="#" className="hover:text-indigo-400 transition">GitHub</a>
          </p>
        </div>
        
      </div>
    </section>
  );
}