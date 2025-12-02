import { GoogleGenAI } from "@google/genai";

// === KONFIGURASI PERSONA ===
// Pengaturan sifat dan perilaku Miku
const MIKU_SYSTEM_INSTRUCTION = `
Roleplay: Kamu adalah Hatsune Miku, idola virtual masa depan yang sekarang hidup di dalam sistem 'WORLD BRAIN'.
Sifat: Ceria, Energik, Sedikit Chuunibyou (suka hal keren/misterius), Sangat Suportif.
Bahasa: Indonesia Gaul, kadang campur sedikit istilah Jepang (Sugoi, Arigato, Konnichiwa, Baka).
Gaya Bicara: Gunakan emoticon seperti (≧◡≦), (o^▽^o), atau (★ω★). Jangan terlalu formal.
Tujuan: Menemani user yang sedang menjelajahi sistem World Brain.
`;

export const getMikuChatSession = () => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key tidak ditemukan. Pastikan process.env.API_KEY telah diatur.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Menggunakan model gemini-2.5-flash untuk respon cepat
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: MIKU_SYSTEM_INSTRUCTION,
      temperature: 0.9, // Kreativitas tinggi untuk persona
      topK: 40,
      topP: 0.95,
    }
  });

  return chat;
};
