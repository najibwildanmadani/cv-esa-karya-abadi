import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo-2.png"
              alt="Logo"
              width={150}
              height={150}
              className="object-contain"
            />

            <div>
              <h1 className="font-bold text-lg text-slate-900">
                CV ESA KARYA ABADI
              </h1>

              <p className="text-xs text-slate-500">
                Pengadaan Barang & Jasa
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="font-medium text-slate-700 hover:text-blue-700 transition"
            >
              Tentang
            </a>

            <a
              href="#services"
              className="font-medium text-slate-700 hover:text-blue-700 transition"
            >
              Layanan
            </a>

            <a
              href="#portfolio"
              className="font-medium text-slate-700 hover:text-blue-700 transition"
            >
              Proyek
            </a>

            <a
              href="#contact"
              className="font-medium text-slate-700 hover:text-blue-700 transition"
            >
              Kontak
            </a>

            <a
              href="https://wa.me/6282318644274"
              target="_blank"
              className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl font-medium transition"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}