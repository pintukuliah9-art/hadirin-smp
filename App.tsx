
import React, { useState, useEffect } from 'react';
import { View, Student, AttendanceRecord } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AttendanceForm from './components/AttendanceForm';
import StudentList from './components/StudentList';
import AttendanceLog from './components/AttendanceLog';
import AiInsights from './components/AiInsights';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  // Persistence using LocalStorage
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('hadirin_students');
    return saved ? JSON.parse(saved) : [
      { nis: '1001', nama: 'Aditya Pratama', kelas: '7A' },
      { nis: '1002', nama: 'Bella Safira', kelas: '7A' },
      { nis: '1003', nama: 'Citra Dewi', kelas: '7B' }
    ];
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('hadirin_records');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hadirin_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('hadirin_records', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  const addStudent = (student: Student) => {
    if (students.some(s => s.nis === student.nis)) {
      alert('NIS sudah terdaftar!');
      return;
    }
    setStudents([...students, student]);
  };

  const removeStudent = (nis: string) => {
    setStudents(students.filter(s => s.nis !== nis));
  };

  const addAttendanceRecord = (record: AttendanceRecord) => {
    // Basic check to see if student already marked today
    const alreadyMarked = attendanceRecords.some(r => r.nis === record.nis && r.tanggal === record.tanggal);
    if (alreadyMarked) {
      if (!window.confirm('Murid ini sudah diabsen hari ini. Update data?')) return;
      setAttendanceRecords(prev => prev.filter(r => !(r.nis === record.nis && r.tanggal === record.tanggal)).concat(record));
    } else {
      setAttendanceRecords([...attendanceRecords, record]);
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard records={attendanceRecords} />;
      case 'absensi':
        return <AttendanceForm students={students} onAddRecord={addAttendanceRecord} />;
      case 'murid':
        return <StudentList students={students} onAddStudent={addStudent} onRemoveStudent={removeStudent} />;
      case 'log':
        return <AttendanceLog records={attendanceRecords} />;
      case 'ai':
        return <AiInsights records={attendanceRecords} students={students} />;
      default:
        return <Dashboard records={attendanceRecords} />;
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      <div className="animate-in fade-in duration-300">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
