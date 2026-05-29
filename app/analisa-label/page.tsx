"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function AnalisaLabel() {
  const [namaProduk, setNamaProduk] = useState("");
  const [ukuranKemasan, setUkuranKemasan] = useState("");
  const [ukuranSajian, setUkuranSajian] = useState("");
  const [kalori, setKalori] = useState("");
  const [protein, setProtein] = useState("");
  const [lemak, setLemak] = useState("");
  const [lemakJenuh, setLemakJenuh] = useState("");
  const [karbohidrat, setKarbohidrat] = useState("");
  const [gula, setGula] = useState("");
  const [serat, setSerat] = useState("");
  const [sodium, setSodium] = useState("");
  const [tujuan, setTujuan] = useState("Menjaga berat badan ideal");
  const [hasil, setHasil] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!namaProduk) {
      alert("Mohon isi nama produk terlebih dahulu.");
      return;
    }

    setLoading(true);
    setHasil("");

    try {
      const response = await fetch("/api/analisa-label", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_produk: namaProduk,
          ukuran_kemasan: Number(ukuranKemasan),
          ukuran_sajian: Number(ukuranSajian),
          kalori: Number(kalori),
          protein: Number(protein),
          lemak: Number(lemak),
          lemak_jenuh: Number(lemakJenuh),
          karbohidrat: Number(karbohidrat),
          gula: Number(gula),
          serat: Number(serat),
          sodium: Number(sodium),
          tujuan,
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
          <h1 className="text-3xl font-bold text-green-800 mb-2">
            🏷️ Analisa Label Nutrisi
          </h1>
          <p className="text-gray-500">
            Masukkan informasi dari label kemasan makanan dan AI akan menganalisa apakah makanan ini sehat.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Produk</label>
            <input
              type="text"
              value={namaProduk}
              onChange={(e) => setNamaProduk(e.target.value)}
              placeholder="Contoh: Mie Instan Goreng"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ukuran Total Kemasan (gram)
              </label>
              <input
                type="number"
                value={ukuranKemasan}
                onChange={(e) => setUkuranKemasan(e.target.value)}
                placeholder="0"
                min={0}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ukuran 1 Sajian di Label (gram)
              </label>
              <input
                type="number"
                value={ukuranSajian}
                onChange={(e) => setUkuranSajian(e.target.value)}
                placeholder="0"
                min={0}
                className={inputClass}
              />
            </div>
          </div>

          {Number(ukuranKemasan) > 0 && Number(ukuranSajian) > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700">
              📊 1 kemasan = <strong>{(Number(ukuranKemasan) / Number(ukuranSajian)).toFixed(1)} sajian</strong>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">🔢 Nilai Gizi per 1 Sajian</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Kalori (kkal)", value: kalori, setter: setKalori },
                { label: "Protein (gram)", value: protein, setter: setProtein },
                { label: "Lemak Total (gram)", value: lemak, setter: setLemak },
                { label: "Lemak Jenuh (gram)", value: lemakJenuh, setter: setLemakJenuh },
                { label: "Karbohidrat (gram)", value: karbohidrat, setter: setKarbohidrat },
                { label: "Gula (gram)", value: gula, setter: setGula },
                { label: "Serat (gram)", value: serat, setter: setSerat },
                { label: "Sodium (mg)", value: sodium, setter: setSodium },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    placeholder="0"
                    min={0}
                    step={0.1}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tujuan Kesehatan
            </label>
            <select
              value={tujuan}
              onChange={(e) => setTujuan(e.target.value)}
              className={inputClass}
            >
              {[
                "Menjaga berat badan ideal",
                "Diet menurunkan berat badan",
                "Menambah massa otot",
                "Menjaga kesehatan jantung",
                "Umum / tidak ada tujuan khusus",
              ].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-all disabled:opacity-50"
          >
            {loading ? "AI sedang menganalisa..." : "Analisa Label"}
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