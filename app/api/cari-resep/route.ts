import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { mode, kata_kunci, porsi, preferensi } = await request.json();

    const preferensi_info = preferensi.length > 0 ? preferensi.join(", ") : "tidak ada preferensi khusus";

    const prompt_context = mode === "nama"
      ? `Berikan resep lengkap untuk masakan: ${kata_kunci}`
      : `Berikan 2-3 rekomendasi resep berdasarkan bahan-bahan berikut:
${kata_kunci}

ATURAN PENTING:
- Tidak harus menggunakan SEMUA bahan dari list, boleh pilih sebagian saja
- Boleh menambahkan bahan lain di luar list untuk melengkapi resep
- Sebutkan bahan mana dari list yang digunakan dan bahan tambahan apa yang perlu disiapkan
- Rekomendasikan resep yang BERBEDA-BEDA satu sama lain`;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Kamu adalah chef profesional dan ahli nutrisi yang membantu menemukan resep masakan.",
        },
        {
          role: "user",
          content: `
${prompt_context}

Jumlah porsi: ${porsi}
Preferensi: ${preferensi_info}

Berikan resep dalam format berikut:

## [Nama Masakan]

### Deskripsi Singkat
(cerita singkat tentang masakan ini)

### Bahan-bahan (untuk ${porsi} porsi)
(daftar bahan lengkap dengan takaran yang sudah disesuaikan untuk ${porsi} porsi)

### Cara Memasak
(langkah-langkah memasak yang jelas)

### Informasi Nutrisi per Porsi
- Kalori: ... kkal
- Protein: ... gram
- Lemak: ... gram
- Karbohidrat: ... gram
- Serat: ... gram

### Tingkat Kesulitan
(Mudah / Sedang / Sulit) — dan estimasi waktu memasak

### Tips Chef
(1-2 tips untuk hasil terbaik)
          `,
        },
      ],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}