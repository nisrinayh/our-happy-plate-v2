"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function AnalisaResep() {
  const [namaResep, setNamaResep] = useState("");
  const [bahan, setBahan] = useState("");
  const [porsi, setPorsi] = useState(2);
  const [hasil, setHasil] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!namaResep || !bahan) {
      alert("Mohon isi nama resep dan daftar bahan terlebih dahulu.");
      return;
    }

    setLoading(true);
    setHasil("");

    try {
      const response = await fetch("/api/analisa-resep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama_resep: namaResep, bahan, porsi }),
      });

      const data = await response.json();
      setHasil(data.result);
    } catch {
      setHasil("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2">
            🔍 Analisa Resep
          </h1>
          <p className="text-gray-500">
            Masukkan resep Anda dan AI akan menganalisa kandungan nutrisinya.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nama Resep
            </label>
            <input
              type="text"
              value={namaResep}
              onChange={(e) => setNamaResep(e.target.value)}
              placeholder="Contoh: Ayam Goreng Kunyit"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Daftar Bahan
            </label>
            <textarea
              value={bahan}
              onChange={(e) => setBahan(e.target.value)}
              placeholder="Contoh:&#10;- 500g ayam&#10;- 2 siung bawang putih&#10;- 1 sdt kunyit&#10;- Garam secukupnya"
              rows={6}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah Porsi
            </label>
            <input
              type="number"
              value={porsi}
              onChange={(e) => setPorsi(Number(e.target.value))}
              min={1}
              max={20}
              className="w-32 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "AI sedang menganalisa..." : "Analisa Nutrisi"}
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