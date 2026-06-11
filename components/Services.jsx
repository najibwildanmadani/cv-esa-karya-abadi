export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gray-50"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Layanan Kami
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="p-8 bg-white rounded-xl shadow">
            Pengadaan Barang
          </div>

          <div className="p-8 bg-white rounded-xl shadow">
            Pengadaan Peralatan
          </div>

          <div className="p-8 bg-white rounded-xl shadow">
            Konsultasi
          </div>
        </div>
      </div>
    </section>
  );
}