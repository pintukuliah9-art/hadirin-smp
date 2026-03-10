
import React, { useState } from 'react';
import { Student } from '../types';
import { CLASSES } from '../constants';

interface StudentListProps {
  students: Student[];
  onAddStudent: (student: Student) => void;
  onRemoveStudent: (nis: string) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onAddStudent, onRemoveStudent }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newStudent, setNewStudent] = useState({ nis: '', nama: '', kelas: CLASSES[0] });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.nis || !newStudent.nama) return;
    onAddStudent(newStudent);
    setNewStudent({ nis: '', nama: '', kelas: CLASSES[0] });
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Daftar Murid</h3>
          <p className="text-slate-500 text-sm">Total {students.length} murid terdaftar.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-all flex items-center space-x-2"
        >
          <span>{isAdding ? 'Batal' : 'Tambah Murid'}</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">NIS</label>
              <input
                type="text"
                value={newStudent.nis}
                onChange={(e) => setNewStudent({...newStudent, nis: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="12345"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Nama Lengkap</label>
              <input
                type="text"
                value={newStudent.nama}
                onChange={(e) => setNewStudent({...newStudent, nama: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Budi Santoso"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Kelas</label>
              <select
                value={newStudent.kelas}
                onChange={(e) => setNewStudent({...newStudent, kelas: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
            >
              Simpan
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">NIS</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Nama</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Kelas</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                  Belum ada data murid. Silakan tambah data murid baru.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.nis} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-slate-600">{student.nis}</td>
                  <td className="px-6 py-4 font-medium text-slate-800">{student.nama}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded">
                      {student.kelas}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => onRemoveStudent(student.nis)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
