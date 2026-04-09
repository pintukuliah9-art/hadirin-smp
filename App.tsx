
import React, { useState, useEffect } from 'react';
import { View, Student, AttendanceRecord } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AttendanceForm from './components/AttendanceForm';
import StudentList from './components/StudentList';
import AttendanceLog from './components/AttendanceLog';
import AiInsights from './components/AiInsights';
import { 
  auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged, 
  collection, onSnapshot, query, setDoc, doc, addDoc, deleteDoc, User 
} from './firebase';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        setAuthError(null);
        // Sync user profile to Firestore (background)
        const userRef = doc(db, 'users', currentUser.uid);
        setDoc(userRef, {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
          role: 'teacher' // Default role
        }, { merge: true }).catch(err => console.error("Sync error:", err));
      }
    });
    return () => unsubscribe();
  }, []);

  // Student Listener
  useEffect(() => {
    if (!user) {
      setStudents([]);
      return;
    }
    const q = query(collection(db, 'students'));
    return onSnapshot(q, (snapshot) => {
      setStudents(snapshot.docs.map(doc => doc.data() as Student));
    }, (error) => console.error("Students sync error:", error));
  }, [user]);

  // Attendance Listener
  useEffect(() => {
    if (!user) {
      setAttendanceRecords([]);
      return;
    }
    const q = query(collection(db, 'attendance'));
    return onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as AttendanceRecord));
      setAttendanceRecords(data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    }, (error) => console.error("Attendance sync error:", error));
  }, [user]);

  const handleLogin = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Login failed:", error);
      if (error.code === 'auth/popup-closed-by-user') {
        setAuthError("Jendela login ditutup sebelum selesai. Silakan coba lagi.");
      } else if (error.code === 'auth/cancelled-popup-request') {
        setAuthError("Permintaan login dibatalkan. Silakan klik tombol login lagi.");
      } else if (error.code === 'auth/popup-blocked') {
        setAuthError("Pop-up diblokir oleh browser. Silakan izinkan pop-up untuk situs ini.");
      } else {
        setAuthError("Gagal login. Pastikan koneksi internet stabil dan pop-up diizinkan.");
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAuthError(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const addStudent = async (student: Student) => {
    if (students.some(s => s.nis === student.nis)) {
      alert('NIS sudah terdaftar!');
      return;
    }
    try {
      await setDoc(doc(db, 'students', student.nis), student);
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  const removeStudent = async (nis: string) => {
    try {
      await deleteDoc(doc(db, 'students', nis));
    } catch (error) {
      console.error("Error removing student:", error);
    }
  };

  const addAttendanceRecord = async (record: AttendanceRecord) => {
    if (!user) return;

    const recordWithUid = { ...record, uid: user.uid };
    
    // Check if student already marked today
    const existingRecord = attendanceRecords.find(r => r.nis === record.nis && r.tanggal === record.tanggal);
    
    try {
      if (existingRecord) {
        if (!window.confirm('Murid ini sudah diabsen hari ini. Update data?')) return;
        await setDoc(doc(db, 'attendance', existingRecord.id), recordWithUid);
      } else {
        await addDoc(collection(db, 'attendance'), recordWithUid);
      }
    } catch (error) {
      console.error("Error adding attendance record:", error);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-indigo-900 text-white p-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Hadirin AI</h1>
          <p className="text-indigo-200">Sistem Absensi Cerdas Berbasis Cloud</p>
        </div>
        <button 
          onClick={handleLogin}
          className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold shadow-xl hover:bg-indigo-50 transition-all flex items-center space-x-3"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
          <span>Login dengan Google</span>
        </button>
        {authError && (
          <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-sm text-red-100 max-w-xs text-center animate-in slide-in-from-top-2 duration-300">
            {authError}
          </div>
        )}
      </div>
    );
  }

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
    <Layout activeView={activeView} setActiveView={setActiveView} user={user} onLogout={handleLogout}>
      <div className="animate-in fade-in duration-300">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
