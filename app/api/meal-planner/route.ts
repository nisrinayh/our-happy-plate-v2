import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { nama, usia, jenis_kelamin, berat_badan, tinggi_badan, aktivitas, tujuan, preferensi, alergi, durasi } = await request.json();

    const bmi = berat_badan / ((tinggi_badan / 100) ** 2);
    let kategori_bmi = "";
    if (bmi < 18.5) kategori_bmi = "Berat Badan Kurang (Underweight)";
    else if (bmi < 25) kategori_bmi = "Berat Badan Normal";
    else if (bmi < 30) kategori_bmi = "Berat Badan Berlebih (Overweight)";
    else kategori_bmi = "Obesitas";

    const preferensi_info = preferensi.length > 0 ? preferensi.join(", ") : "tidak ada preferensi khusus";
    const alergi_info = alergi || "tidak ada";

    let format_hari = "";
    if (durasi === "1 Hari") {
      format_hari = `
## Meal Plan Harian

### 🌅 Sarapan (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### ☀️ Makan Siang (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🌙 Makan Malam (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🍎 Snack (... kkal)
- Snack pagi: ...
- Snack sore: ...

## Total Nutrisi Harian
- Total Kalori: ... kkal
- Total Protein: ... gram
- Total Lemak: ... gram
- Total Karbohidrat: ... gram

## Saran Khusus untuk ${nama}
(3-4 saran personal)
      `;
    } else if (durasi === "3 Hari") {
      format_hari = `
Untuk setiap hari (Hari 1, Hari 2, Hari 3):

## Hari [X]

### 🌅 Sarapan (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### ☀️ Makan Siang (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🌙 Makan Malam (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🍎 Snack (... kkal)
- Snack pagi: ...
- Snack sore: ...

Pastikan menu setiap hari BERBEDA dan bervariasi.

## Total Nutrisi Harian (Rata-rata)
- Total Kalori: ... kkal
- Total Protein: ... gram
- Total Lemak: ... gram
- Total Karbohidrat: ... gram

## Saran Khusus
(3-4 saran personal)
      `;
    } else {
      format_hari = `
Untuk setiap hari (Hari 1 sampai Hari 7):

## Hari [X]

### 🌅 Sarapan (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### ☀️ Makan Siang (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🌙 Makan Malam (... kkal)
- Menu: ...
- Bahan & Takaran: ...
- Tips penyajian: ...

### 🍎 Snack (... kkal)
- Snack pagi: ...
- Snack sore: ...

Pastikan menu setiap hari BERBEDA. Hindari pengulangan menu dalam satu minggu.

## Total Nutrisi Harian (Rata-rata)
- Total Kalori: ... kkal
- Total Protein: ... gram
- Total Lemak: ... gram
- Total Karbohidrat: ... gram

## Saran Khusus
(3-4 saran personal)
      `;
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Kamu adalah ahli gizi dan nutrisi yang membantu menyusun rencana makan harian yang sehat dan dipersonalisasi.",
        },
        {
          role: "user",
          content: `
Susun meal plan ${durasi} untuk seseorang dengan data berikut:

Nama: ${nama}
Usia: ${usia} tahun
Jenis Kelamin: ${jenis_kelamin}
Berat Badan: ${berat_badan} kg
Tinggi Badan: ${tinggi_badan} cm
BMI: ${bmi.toFixed(1)} (${kategori_bmi})
Tingkat Aktivitas: ${aktivitas}
Tujuan: ${tujuan}
Preferensi Makanan: ${preferensi_info}
Alergi/Pantangan: ${alergi_info}

## Analisa Kondisi ${nama}
(jelaskan kondisi kesehatan berdasarkan BMI dan data di atas)

## Kebutuhan Kalori Harian
- Total Kalori: ... kkal/hari
- Protein: ... gram/hari
- Lemak: ... gram/hari
- Karbohidrat: ... gram/hari

${format_hari}
          `,
        },
      ],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
      bmi: bmi.toFixed(1),
      kategori_bmi,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan" },
      { status: 500 }
    );
  }
}