export default function Footer() {
  return (
    // Gunakan warna latar yang sangat gelap agar konsisten
    <footer className="bg-gray-950 text-gray-500 py-6 relative">
      <div className="container mx-auto px-6">
        
        {/* Garis pemisah halus untuk visual interest */}
        <div className="border-t border-gray-800 mb-6" />
        
        {/* Teks Copyright */}
        <p className="text-center text-sm">
          © {new Date().getFullYear()} **Dimas's Portfolio**. Dibangun dengan <span className="text-indigo-500">React</span> dan <span className="text-indigo-500">Tailwind CSS</span>.
        </p>
        
        {/* Opsional: Tautan Cepat */}
        <div className="flex justify-center space-x-4 mt-2">
            <a href="#hero" className="text-xs hover:text-indigo-400 transition">Beranda</a>
            <a href="#projects" className="text-xs hover:text-indigo-400 transition">Proyek</a>
            <a href="#contact" className="text-xs hover:text-indigo-400 transition">Kontak</a>
        </div>
        
      </div>
    </footer>
  );
}