"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const provinsiList = [
  "Aceh", "Bali", "Banten", "Bengkulu", "DI Yogyakarta",
  "DKI Jakarta", "Gorontalo", "Jambi", "Jawa Barat", "Jawa Tengah",
  "Jawa Timur", "Kalimantan Barat", "Kalimantan Selatan", "Kalimantan Tengah",
  "Kalimantan Timur", "Kalimantan Utara", "Kepulauan Bangka Belitung",
  "Kepulauan Riau", "Lampung", "Maluku", "Maluku Utara",
  "Nusa Tenggara Barat", "Nusa Tenggara Timur", "Papua", "Papua Barat",
  "Riau", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tengah",
  "Sulawesi Tenggara", "Sulawesi Utara", "Sumatera Barat", "Sumatera Selatan",
  "Sumatera Utara",
];

const jenisList = [
  "Makanan Utama", "Sup & Soto", "Sambal & Bumbu",
  "Kue & Jajanan", "Minuman Tradisional",
];

export default function JelajahNusantara() {
  const [provinsi, setProvinsi] = useState("Aceh");
  const [bahanUtama, setBahanUtama] = useState("");
  const [jenisMasakan, setJenisMasakan] = useState(["Makanan Utama"]);
  const [jumlahResep, setJumlahResep] = useState(3);
  const [hasil, setHasil] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleJenis = (jenis: string) => {
    setJenisMasakan((prev) =>
      prev.includes(jenis)
        ? prev.filter((j) => j !== jenis)
        : [...prev, jenis]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    setHasil("");

    try {
      const response = await fetch("/api/jelajah-nusantara", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provinsi,
          bahan_utama: bahanUtama,
          jenis_masakan: jenisMasakan,
          jumlah_resep: jumlahResep,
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

  const resepList = hasil.split("---").filter((r) => r.trim().length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2">
            🗺️ Jelajah Nusantara
          </h1>
          <p className="text-gray-500">
            Temukan resep masakan khas daerah Indonesia lengkap dengan informasi nutrisi dan budayanya.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Provinsi</label>
              <select value={provinsi} onChange={(e) => setProvinsi(e.target.value)} className={inputClass}>
                {provinsiList.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bahan Utama <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={bahanUtama}
                onChange={(e) => setBahanUtama(e.target.value)}
                placeholder="Contoh: ayam, ikan, daging"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Jenis Masakan</label>
            <div className="flex flex-wrap gap-2">
              {jenisList.map((jenis) => (
                <button
                  key={jenis}
                  onClick={() => toggleJenis(jenis)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    jenisMasakan.includes(jenis)
                      ? "bg-green-700 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {jenis}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah Resep: <span className="text-green-700 font-semibold">{jumlahResep}</span>
            </label>
            <input
              type="range" min={1} max={5} value={jumlahResep}
              onChange={(e) => setJumlahResep(Number(e.target.value))}
              className="w-full accent-green-700"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-all disabled:opacity-50"
          >
            {loading ? `Mencari resep khas ${provinsi}...` : "Jelajahi Resep"}
          </button>
        </div>

        {resepList.length > 0 && (
          <div className="mt-8 space-y-6">
            {resepList.map((resep, index) => {
              const cleanResep = resep.replace(/NAMA_RESEP:.*\n/, "").trim();
              return (
                <div key={index} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                  <div className="markdown">
                    <ReactMarkdown>{cleanResep}</ReactMarkdown>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}