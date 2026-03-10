
import React, { useState } from 'react';
import { AttendanceRecord, Student } from '../types';
import { analyzeAttendance } from '../services/geminiService';

interface AiInsightsProps {
  records: AttendanceRecord[];
  students: Student[];
}

const AiInsights: React.FC<AiInsightsProps> = ({ records, students }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeAttendance(records, students);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Asisten Analitik AI
          </h3>
          <p className="text-indigo-100 mb-6 max-w-lg">
            Gunakan kecerdasan buatan Gemini untuk menganalisis pola kehadiran murid, mendeteksi risiko putus sekolah, dan mendapatkan rekomendasi otomatis.
          </p>
          <button
            onClick={handleAnalyze}
            disabled={loading || records.length === 0}
            className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-md disabled:opacity-50"
          >
            {loading ? 'Menganalisis...' : 'Analisis Data Sekarang'}
          </button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-10 left-1/2 w-32 h-32 bg-indigo-400 rounded-full opacity-10 blur-2xl"></div>
      </div>

      {analysis && (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-bold text-slate-800">Hasil Analisis Gemini</h4>
            <span className="text-xs text-slate-400">Baru saja diupdate</span>
          </div>
          <div className="prose prose-indigo max-w-none text-slate-600 leading-relaxed space-y-4">
             {analysis.split('\n').map((line, i) => (
               <p key={i}>{line}</p>
             ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-xs text-slate-400 italic">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Analisis dihasilkan secara otomatis oleh model Gemini-3-Flash. Selalu tinjau kembali data sebelum mengambil keputusan.
          </div>
        </div>
      )}

      {records.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-sm flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Belum ada data absensi untuk dianalisis. Silakan masukkan absensi harian terlebih dahulu.
        </div>
      )}
    </div>
  );
};

export default AiInsights;
