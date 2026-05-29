import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { nama_resep, bahan, porsi } = await request.json();

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Kamu adalah ahli nutrisi yang membantu menganalisa kandungan gizi resep masakan.",
        },
        {
          role: "user",
          content: `
            Analisa kandungan nutrisi dari resep berikut:
            
            Nama Resep: ${nama_resep}
            Jumlah Porsi: ${porsi}
            
            Bahan-bahan:
            ${bahan}
            
            Berikan informasi dalam format berikut:
            
            ## Informasi Nutrisi per Porsi
            - Kalori: ... kkal
            - Protein: ... gram
            - Lemak: ... gram
            - Karbohidrat: ... gram
            - Serat: ... gram
            - Sodium: ... mg
            
            ## Analisa Kesehatan
            (jelaskan manfaat kesehatan dari resep ini dalam 3-4 kalimat)
            
            ## Saran
            (berikan 2-3 saran untuk membuat resep ini lebih sehat)
          `,
        },
      ],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menganalisa resep" },
      { status: 500 }
    );
  }
}