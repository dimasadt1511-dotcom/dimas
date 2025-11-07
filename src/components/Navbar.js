export default function Navbar() {
  return (
    // Latar Belakang sangat gelap, buram (blur), dan terpasang tetap
    <nav className="fixed top-0 left-0 w-full bg-gray-950/70 text-gray-200 shadow-xl shadow-black/30 z-50 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo / Judul - Menggunakan Aksen Indigo */}
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(129,140,248,0.4)]">
          Dimas Portfolio
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 text-base font-medium">
          <li>
            <a
              href="#projects"
              // Efek hover konsisten dengan warna aksen baru
              className="relative hover:text-indigo-400 transition duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-gradient-to-r from-indigo-500 to-purple-500 hover:after:w-full after:transition-all after:duration-300"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              // Efek hover konsisten dengan warna aksen baru
              className="relative hover:text-indigo-400 transition duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-gradient-to-r from-indigo-500 to-purple-500 hover:after:w-full after:transition-all after:duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}