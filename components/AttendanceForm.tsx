
import React, { useState } from 'react';
import { Student, AttendanceStatus, AttendanceRecord } from '../types';
import { CLASSES } from '../constants';

interface AttendanceFormProps {
  students: Student[];
  onAddRecord: (record: AttendanceRecord) => void;
}

const AttendanceForm: React.FC<AttendanceFormProps> = ({ students, onAddRecord }) => {
  const [selectedClass, setSelectedClass] = useState(CLASSES[0]);
  const [selectedNIS, setSelectedNIS] = useState('');
  const [status, setStatus] = useState<AttendanceStatus>(AttendanceStatus.HADIR);
  const [note, setNote] = useState('');

  const filteredStudents = students.filter(s => s.kelas === selectedClass);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.nis === selectedNIS);
    if (!student) return;

    const newRecord: AttendanceRecord = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      tanggal: new Date().toISOString().split('T')[0],
      nis: student.nis,
      nama: student.nama,
      kelas: student.kelas,
      status: status,
      keterangan: note
    };

    onAddRecord(newRecord);
    setNote('');
    // After logging, clear NIS to select next student
    setSelectedNIS('');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 bg-indigo-600 text-white">
        <h3 className="text-xl font-bold">Input Absensi Harian</h3>
        <p className="text-indigo-100 text-sm">Pilih kelas dan masukkan data kehadiran murid.</p>
      </div>
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Pilih Kelas</label>
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setSelectedNIS('');
              }}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            >
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Pilih Murid</label>
            <select
              value={selectedNIS}
              onChange={(e) => setSelectedNIS(e.target.value)}
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            >
              <option value="">-- Pilih Murid --</option>
              {filteredStudents.map(s => <option key={s.nis} value={s.nis}>{s.nama}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Status Kehadiran</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.values(AttendanceStatus).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                  status === s 
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Keterangan (Opsional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Misal: Sakit flu, Izin keperluan keluarga..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all min-h-[100px]"
          />
        </div>

        <button
          type="submit"
          disabled={!selectedNIS}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Simpan Absensi
        </button>
      </form>
    </div>
  );
};

export default AttendanceForm;
