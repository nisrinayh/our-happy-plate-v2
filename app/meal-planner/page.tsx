"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const preferensiList = [
  "Halal", "Vegetarian", "Bebas Gluten",
  "Rendah Gula", "Suka Masakan Indonesia", "Suka Masakan Internasional",
];

export default function MealPlanner() {
  const [nama, setNama] = useState("");
  const [usia, setUsia] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("Perempuan");
  const [beratBadan, setBeratBadan] = useState("");
  const [tinggiBadan, setTinggiBadan] = useState("");
  const [aktivitas, setAktivitas] = useState("Sedentary (jarang olahraga, kerja duduk)");
  const [tujuan, setTujuan] = useState("Menurunkan berat badan");
  const [preferensi, setPreferensi] = useState(["Halal", "Suka Masakan Indonesia"]);
  const [alergi, setAlergi] = useState("");
  const [durasi, setDurasi] = useState("1 Hari");
  const [hasil, setHasil] = useState("");
  const [bmi, setBmi] = useState("");
  const [kategoriBmi, setKategoriBmi] = useState("");
  const [loading, setLoading] = useState(false);

  const togglePreferensi = (p: string) => {
    setPreferensi((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = async () => {
    if (!nama || !beratBadan || !tinggiBadan || !usia) {
      alert("Mohon isi semua data diri terlebih dahulu.");
      return;
    }

    setLoading(true);
    setHasil("");
    setBmi("");

    try {
      const response = await fetch("/api/meal-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama, usia: Number(usia),
          jenis_kelamin: jenisKelamin,
          berat_badan: Number(beratBadan),
          tinggi_badan: Number(tinggiBadan),
          aktivitas, tujuan, preferensi, alergi, durasi,
        }),
      });

      const data = await response.json();
      setHasil(data.result);
      setBmi(data.bmi);
      setKategoriBmi(data.kategori_bmi);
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
          <h1 className="text-3xl font-bold text-green-800 mb-2">🗓️ Meal Planner</h1>
          <p className="text-gray-500">
            Masukkan data diri Anda dan AI akan menyusun rencana makan yang dipersonalisasi.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-6">
          <h2 className="text-base font-semibold text-gray-700">📊 Data Diri</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama</label>
              <input type="text" value={nama} onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: Nisrina" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Usia (tahun)</label>
              <input type="number" value={usia} onChange={(e) => setUsia(e.target.value)}
                placeholder="25" min={10} max={100} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Berat Badan (kg)</label>
              <input type="number" value={beratBadan} onChange={(e) => setBeratBadan(e.target.value)}
                placeholder="55" min={20} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tinggi Badan (cm)</label>
              <input type="number" value={tinggiBadan} onChange={(e) => setTinggiBadan(e.target.value)}
                placeholder="160" min={100} className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Jenis Kelamin</label>
            <div className="flex gap-3">
              {["Perempuan", "Laki-laki"].map((jk) => (
                <button key={jk} onClick={() => setJenisKelamin(jk)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    jenisKelamin === jk ? "bg-green-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}>
                  {jk}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tingkat Aktivitas</label>
            <select value={aktivitas} onChange={(e) => setAktivitas(e.target.value)} className={inputClass}>
              {[
                "Sedentary (jarang olahraga, kerja duduk)",
                "Lightly Active (olahraga ringan 1-3x seminggu)",
                "Moderately Active (olahraga sedang 3-5x seminggu)",
                "Very Active (olahraga berat 6-7x seminggu)",
                "Extra Active (atlet / kerja fisik berat)",
              ].map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tujuan Kesehatan</label>
            <select value={tujuan} onChange={(e) => setTujuan(e.target.value)} className={inputClass}>
              {[
                "Menurunkan berat badan",
                "Menjaga berat badan ideal",
                "Menambah berat badan / massa otot",
                "Menjaga kesehatan jantung",
                "Meningkatkan energi harian",
              ].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Preferensi Makanan</label>
            <div className="flex flex-wrap gap-2">
              {preferensiList.map((p) => (
                <button key={p} onClick={() => togglePreferensi(p)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    preferensi.includes(p) ? "bg-green-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alergi / Pantangan <span className="text-gray-400">(opsional)</span>
            </label>
            <input type="text" value={alergi} onChange={(e) => setAlergi(e.target.value)}
              placeholder="Contoh: kacang, seafood, susu" className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">📅 Durasi Meal Plan</label>
            <div className="flex gap-3">
              {["1 Hari", "3 Hari", "7 Hari"].map((d) => (
                <button key={d} onClick={() => setDurasi(d)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    durasi === d ? "bg-green-700 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-orange-500 transition-all disabled:opacity-50">
            {loading ? "AI sedang menyusun meal plan..." : "Buat Meal Plan Saya"}
          </button>
        </div>

        {bmi && (
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { label: "BMI Anda", value: bmi },
              { label: "Kategori", value: kategoriBmi },
              { label: "Tinggi / Berat", value: `${tinggiBadan}cm / ${beratBadan}kg` },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
                <div className="text-xs text-gray-400 mb-1">{stat.label}</div>
                <div className="text-sm font-semibold text-green-700">{stat.value}</div>
              </div>
            ))}
          </div>
        )}

        {hasil && (
          <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="markdown">
              <ReactMarkdown>{hasil}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}