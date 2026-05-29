"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const preferensiList = ["Halal", "Vegetarian", "Rendah Kalori", "Rendah Lemak", "Tinggi Protein"];

export default function CariResep() {
  const [mode, setMode] = useState("nama");
  const [kataKunci, setKataKunci] = useState("");
  const [porsi, setPorsi] = useState(2);
  const [preferensi, setPreferensi] = useState(["Halal"]);
  const [hasil, setHasil] = useState("");
  const [loading, setLoading] = useState(false);

  const togglePreferensi = (p: string) => {
    setPreferensi((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = async () => {
    if (!kataKunci) {
      alert("Mohon isi kolom pencarian terlebih dahulu.");
      return;
    }

    setLoading(true);
    setHasil("");

    try {
      const response = await fetch("/api/cari-resep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          kata_kunci: kataKunci,
          porsi,
          preferensi,
        }),
      });

      const data = await response.json();
      setHasil(data.result);
    } catch {
      setHasil("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2">📖 Cari Resep</h1>
          <p className="text-gray-500">
            Cari resep berdasarkan nama masakan atau bahan yang Anda miliki.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Cara Pencarian</label>
            <div className="flex gap-3">
              <button
                onClick={() => { setMode("nama"); setKataKunci(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === "nama"
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                🔍 Cari berdasarkan nama masakan
              </button>
              <button
                onClick={() => { setMode("bahan"); setKataKunci(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === "bahan"
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                🥦 Cari berdasarkan bahan
              </button>
            </div>
          </div>

          {mode === "nama" ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Masakan</label>
              <input
                type="text"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Contoh: rendang, gado-gado, soto ayam"
                className={inputClass}
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bahan yang Anda Miliki</label>
              <textarea
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Contoh:&#10;- Ayam&#10;- Kentang&#10;- Wortel&#10;- Bawang putih"
                rows={5}
                className={inputClass}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Porsi</label>
              <input
                type="number"
                value={porsi}
                onChange={(e) => setPorsi(Number(e.target.value))}
                min={1}
                max={20}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Preferensi</label>
              <div className="flex flex-wrap gap-2">
                {preferensiList.map((p) => (
                  <button
                    key={p}
                    onClick={() => togglePreferensi(p)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      preferensi.includes(p)
                        ? "bg-green-700 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-all disabled:opacity-50"
          >
            {loading ? "AI sedang mencari resep..." : "Cari Resep"}
          </button>
        </div>

        {hasil && (
          <div className="mt-8 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="markdown">
              <ReactMarkdown>{hasil}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}