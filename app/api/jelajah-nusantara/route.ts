import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { provinsi, bahan_utama, jenis_masakan, jumlah_resep } = await request.json();

    const bahan_info = bahan_utama ? `dengan bahan utama ${bahan_utama}` : "";
    const jenis_info = jenis_masakan.length > 0 ? jenis_masakan.join(", ") : "semua jenis masakan";

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Kamu adalah pakar kuliner dan budaya Indonesia yang menguasai masakan tradisional dari seluruh provinsi di Indonesia.",
        },
        {
          role: "user",
          content: `
Berikan ${jumlah_resep} resep masakan khas provinsi ${provinsi} ${bahan_info}.
Jenis masakan: ${jenis_info}

Untuk setiap resep, berikan informasi dalam format berikut:

---
## [Nama Masakan]

### Tentang Masakan Ini
(cerita singkat tentang masakan ini, asal usul, dan maknanya dalam budaya ${provinsi})

### Bahan-bahan (untuk 4 porsi)
(daftar bahan lengkap dengan takarannya)

### Cara Memasak
(langkah-langkah memasak yang jelas dan mudah diikuti)

### Informasi Nutrisi per Porsi
- Kalori: ... kkal
- Protein: ... gram
- Lemak: ... gram
- Karbohidrat: ... gram
- Serat: ... gram

### Tips
(1-2 tips memasak atau penyajian)
---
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