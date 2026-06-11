import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Kiri */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/20 text-blue-200 text-sm">
              Pengadaan Barang & Jasa Profesional
            </span>

            <h1 className="mt-6 text-5xl lg:text-7xl font-bold text-white leading-tight">
              Solusi Pengadaan
              <span className="block text-blue-400">
                Cepat & Terpercaya
              </span>
            </h1>

            <p className="mt-6 text-xl text-slate-300 max-w-xl">
              CV ESA KARYA ABADI hadir sebagai mitra profesional dalam
              pengadaan barang dan jasa untuk instansi pemerintah,
              perusahaan swasta, pendidikan, dan industri.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Konsultasi Sekarang
              </a>

              <a
                href="#services"
                className="border border-white/20 text-white px-8 py-4 rounded-xl hover:bg-white/10 transition"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Statistik */}
            <div className="mt-12 flex gap-10">
              <div>
                <h3 className="text-3xl font-bold text-white">
                  100+
                </h3>
                <p className="text-slate-400">
                  Proyek Selesai
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  50+
                </h3>
                <p className="text-slate-400">
                  Mitra Aktif
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  24/7
                </h3>
                <p className="text-slate-400">
                  Support
                </p>
              </div>
            </div>
          </div>

          {/* Kanan */}
          <div className="relative">
            <div className="absolute -top-8 -right-8 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-30"></div>

            <div className="relative">
              <Image
                src="/hero.jpg"
                alt="Pengadaan Barang dan Jasa"
                width={700}
                height={700}
                className="rounded-3xl shadow-2xl"
              />

              {/* Floating Card */}
              <div className="absolute -bottom-8 -left-8 bg-white backdrop-blur-lg rounded-2xl p-5 shadow-xl">
                <h3 className="font-bold text-slate-900">
                  Pengadaan Terpercaya
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Tepat waktu & berkualitas
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}