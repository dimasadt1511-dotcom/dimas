// Direkomendasikan jika menggunakan Next.js

export default function Projects() {
  const data = [
    { 
      name: "Pencapaian Saya", 
      desc: "Klik Untuk Melihat", 
      link: "#",
      // Pastikan path image benar saat diimplementasikan
      image: "/images/gambarr 1.jpg" 
    },
    { 
      name: "AI Generate Text", 
      desc: "Aplikasi AI berbasis PHP MVC", 
      link: "#",
      image: "/images/ai-generate.jpg" 
    },
    { 
      name: "Kurikulum App", 
      desc: "Sistem manajemen kurikulum sekolah", 
      link: "#",
      image: "/images/kurikulum.jpg" 
    },
  ];

  return (
    <section
      id="projects"
      // LATAR BELAKANG UTAMA: Menggunakan hitam pekat (bg-black)
      className="relative py-24 bg-gradient-to-b from-black via-[#030303] to-black text-white overflow-hidden"
    >
      
      {/* Efek cahaya background Aksen Indigo/Ungu (Pertahankan) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#4f46e533,_transparent_70%)]" /> 
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_#a855f733,_transparent_70%)]" />

      <div className="relative z-10 container mx-auto text-center px-6">
        <h2 
          // Judul dengan Aksen Gradien Indigo/Ungu
          className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]"
        >
          🧱 Proyek Saya
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((p, i) => (
            <div
              key={i}
              // LATAR BELAKANG KARTU: Menggunakan warna yang sangat gelap (#030303)
              className="bg-[#030303] border border-indigo-700/50 rounded-2xl p-6 shadow-xl shadow-indigo-900/40 hover:shadow-2xl hover:shadow-purple-700/60 hover:scale-[1.03] transition duration-300 transform"
            >
              {/* Gambar proyek */}
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover rounded-xl mb-5 border border-indigo-700/50"
              />

              {/* Isi teks */}
              <h3 className="text-2xl font-semibold mb-3 text-white">{p.name}</h3>
              <p className="text-gray-400 mb-6">{p.desc}</p>
              <a
                href={p.link}
                // Tombol Detail dengan Aksen Ungu
                className="inline-block text-indigo-400 font-semibold hover:text-purple-400 transition duration-300"
              >
                Lihat Detail →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}