export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white overflow-hidden p-6 md:p-0">
      
      {/* Latar Belakang Utama yang Sangat Gelap (Hampir Hitam Murni) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      
      {/* Aksen Cahaya Utama (Fokus di Tengah Atas) - Meniru sumber cahaya di gambar referensi */}
      <div className="absolute top-0 w-full h-[400px] bg-indigo-900/10 blur-[100px] pointer-events-none" />
      
      {/* Aksen Cahaya Sekunder (Aura Ungu/Biru di Bawah Teks) */}
      <div className="absolute bottom-1/4 w-[600px] h-[300px] bg-purple-900/15 rounded-full blur-[150px] animate-pulse-subtle pointer-events-none" />

      {/* Konten Utama (Pastikan Z-Index Tinggi) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-16">
        
        {/* Teks Judul dengan Gradien Lebih Kontras */}
        <h1 className="text-5xl md:text-7xl font-extrabold mb-5 leading-tight tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 drop-shadow-[0_4px_10px_rgba(147,197,253,0.1)]">
          Halo, Saya Dimas 👋
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          Web Developer • Murid • Pembelajar seumur hidup
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#projects"
            className="inline-block bg-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-lg shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all duration-300 transform hover:scale-[1.02]"
          >
            Lihat Proyek Saya
          </a>
          <a
            href="#contact"
            className="inline-block bg-transparent border border-gray-600 text-gray-300 font-semibold text-lg px-10 py-4 rounded-lg hover:bg-gray-800 hover:border-indigo-600 transition-all duration-300 transform hover:scale-[1.02]"
          >
            Hubungi Saya
          </a>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes pulse-subtle {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}