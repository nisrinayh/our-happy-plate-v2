import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-orange-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">🍽️</div>
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            Our Happy Plate
          </h1>
          <p className="text-xl text-gray-500 mb-3">
            Eat Well. Feel Good. Explore Nusantara.
          </p>
          <p className="text-orange-500 font-medium mb-8">
            ✨ Powered by AI — Gratis untuk semua orang
          </p>
          <Link
            href="/analisa-resep"
            className="bg-green-700 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-500 transition-all"
          >
            Mulai Sekarang
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-4">
            🌟 Apa yang bisa kamu lakukan?
          </h2>
          <p className="text-center text-gray-500 mb-12">
            5 fitur unggulan untuk hidup lebih sehat
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🔍",
                title: "Analisa Resep",
                desc: "Masukkan resep masakan kamu dan dapatkan analisa nutrisi lengkap dari AI — kalori, protein, lemak, dan saran kesehatan.",
                href: "/analisa-resep",
                btn: "Mulai Analisa Resep",
              },
              {
                icon: "🏷️",
                title: "Analisa Label Nutrisi",
                desc: "Input angka dari kemasan makanan dan AI akan menganalisa apakah produk tersebut sehat sesuai tujuan kesehatanmu.",
                href: "/analisa-label",
                btn: "Mulai Analisa Label",
              },
              {
                icon: "🗺️",
                title: "Jelajah Nusantara",
                desc: "Temukan resep masakan khas dari seluruh provinsi di Indonesia, lengkap dengan cerita budaya dan informasi nutrisinya.",
                href: "/jelajah-nusantara",
                btn: "Jelajahi Nusantara",
              },
              {
                icon: "📖",
                title: "Cari Resep",
                desc: "Cari resep berdasarkan nama masakan atau bahan yang kamu punya di rumah. AI akan rekomendasikan resep terbaik.",
                href: "/cari-resep",
                btn: "Cari Resep Sekarang",
              },
              {
                icon: "🗓️",
                title: "Meal Planner",
                desc: "Input data diri kamu dan dapatkan rencana makan harian yang dipersonalisasi lengkap dengan BMI dan kebutuhan kalori.",
                href: "/meal-planner",
                btn: "Buat Meal Plan",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-all flex flex-col"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-green-700 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm flex-1 mb-4">
                  {feature.desc}
                </p>
                <Link
                  href={feature.href}
                  className="bg-green-700 text-white text-sm text-center py-2 px-4 rounded-lg hover:bg-orange-500 transition-all"
                >
                  {feature.btn}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-green-50 py-16 px-6">
        <div className="max-w-4xl mx-auto flex justify-center gap-20 flex-wrap">
          {[
            { number: "5", label: "Fitur Unggulan" },
            { number: "100%", label: "Gratis" },
            { number: "AI", label: "Powered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-orange-500">
                {stat.number}
              </div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm border-t border-gray-100">
        Made with ❤️ for a healthier Indonesia | Our Happy Plate © 2025
      </footer>
    </div>
  );
}