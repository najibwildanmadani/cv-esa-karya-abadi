export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-24"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Portofolio
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {[1,2,3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl shadow overflow-hidden"
            >
              <div className="h-56 bg-blue-900"></div>

              <div className="p-6">
                Proyek {item}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}