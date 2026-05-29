import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const {
      nama_produk, ukuran_kemasan, ukuran_sajian,
      kalori, protein, lemak, lemak_jenuh,
      karbohidrat, gula, serat, sodium, tujuan
    } = await request.json();

    const jumlah_sajian = ukuran_kemasan > 0 && ukuran_sajian > 0
      ? ukuran_kemasan / ukuran_sajian
      : 1;

    const kemasan_info = jumlah_sajian > 1 ? `
Informasi Kemasan:
- Ukuran total kemasan: ${ukuran_kemasan} gram
- Ukuran 1 sajian: ${ukuran_sajian} gram
- Jumlah sajian per kemasan: ${jumlah_sajian.toFixed(1)} sajian

Nilai Gizi per Kemasan (total):
- Kalori: ${(kalori * jumlah_sajian).toFixed(0)} kkal
- Protein: ${(protein * jumlah_sajian).toFixed(1)} gram
- Lemak: ${(lemak * jumlah_sajian).toFixed(1)} gram
- Karbohidrat: ${(karbohidrat * jumlah_sajian).toFixed(1)} gram
- Gula: ${(gula * jumlah_sajian).toFixed(1)} gram
- Serat: ${(serat * jumlah_sajian).toFixed(1)} gram
- Sodium: ${(sodium * jumlah_sajian).toFixed(0)} mg
    ` : "";

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Kamu adalah ahli nutrisi dan gizi yang membantu masyarakat memahami label nutrisi pada kemasan makanan.",
        },
        {
          role: "user",
          content: `
Analisa label nutrisi produk berikut:

Nama Produk: ${nama_produk}

Nilai Gizi per 1 Sajian:
- Kalori: ${kalori} kkal
- Protein: ${protein} gram
- Lemak Total: ${lemak} gram
- Lemak Jenuh: ${lemak_jenuh} gram
- Karbohidrat: ${karbohidrat} gram
- Gula: ${gula} gram
- Serat: ${serat} gram
- Sodium: ${sodium} mg

${kemasan_info}

Tujuan kesehatan pengguna: ${tujuan}

Berikan analisa dalam format berikut:

## Ringkasan Produk
(deskripsikan produk ini secara singkat dari sisi nutrisi)

## Skor Kesehatan
Berikan skor dari 1-10 dan penjelasan singkat mengapa

## Analisa per Komponen
- Kalori: (apakah tinggi/sedang/rendah)
- Protein: (apakah tinggi/sedang/rendah)
- Lemak: (apakah perlu diwaspadai)
- Karbohidrat & Gula: (apakah aman)
- Sodium: (apakah perlu diwaspadai)
- Serat: (apakah cukup)

## Perhatian Khusus
(jika 1 kemasan lebih dari 1 sajian, berikan peringatan)

## Cocok untuk Tujuan Anda?
(apakah produk ini cocok untuk tujuan: ${tujuan})

## Rekomendasi
(2-3 saran praktis)
          `,
        },
      ],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
      jumlah_sajian,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menganalisa label" },
      { status: 500 }
    );
  }
}