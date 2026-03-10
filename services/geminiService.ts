
import { GoogleGenAI, Type } from "@google/genai";
import { AttendanceRecord, Student } from "../types";

export const analyzeAttendance = async (records: AttendanceRecord[], students: Student[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analisis data absensi murid berikut ini. Berikan ringkasan dalam Bahasa Indonesia:
    1. Tren kehadiran minggu ini.
    2. Daftar murid yang memiliki masalah kehadiran (sering Alpa atau Sakit).
    3. Rekomendasi tindakan untuk guru atau wali kelas.
    
    Data Murid: ${JSON.stringify(students)}
    Data Log Absensi: ${JSON.stringify(records)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Tidak ada analisis yang tersedia.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi asisten AI.";
  }
};
