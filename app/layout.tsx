import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Our Happy Plate",
  description: "Eat Well. Feel Good. Explore Nusantara.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={geist.className}>
        <nav className="fixed top-0 left-0 right-0 z-50 bg-green-800 border-b border-green-700 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍽️</span>
              <span className="font-semibold text-white text-lg">Our Happy Plate</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link href="/" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Home
              </Link>
              <Link href="/analisa-resep" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Analisa Resep
              </Link>
              <Link href="/analisa-label" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Analisa Label
              </Link>
              <Link href="/jelajah-nusantara" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Jelajah Nusantara
              </Link>
              <Link href="/cari-resep" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Cari Resep
              </Link>
              <Link href="/meal-planner" className="px-4 py-2 text-sm text-green-100 hover:text-white hover:bg-green-700 rounded-lg transition-all">
                Meal Planner
              </Link>
            </div>
          </div>
        </nav>
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}