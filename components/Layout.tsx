
import React from 'react';
import { View } from '../types';
import { Icons } from '../constants';
import { User } from '../firebase';

interface LayoutProps {
  children: React.ReactNode;
  activeView: View;
  setActiveView: (view: View) => void;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, user, onLogout }) => {
  const navItems: { id: View; label: string; icon: React.FC }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard },
    { id: 'absensi', label: 'Input Absensi', icon: Icons.Attendance },
    { id: 'murid', label: 'Data Murid', icon: Icons.Students },
    { id: 'log', label: 'Log Absensi', icon: Icons.Logs },
    { id: 'ai', label: 'AI Analitik', icon: Icons.AI },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white flex-shrink-0 flex flex-col hidden md:flex">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight">Hadirin AI</h1>
          <p className="text-indigo-300 text-xs">Sistem Absensi Cerdas</p>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeView === item.id 
                  ? 'bg-indigo-700 text-white shadow-lg' 
                  : 'text-indigo-100 hover:bg-indigo-800'
              }`}
            >
              <item.icon />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-indigo-800">
          {user && (
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2 overflow-hidden">
                <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-indigo-400" />
                <div className="overflow-hidden">
                  <p className="text-xs font-bold truncate">{user.displayName}</p>
                  <p className="text-[10px] text-indigo-300 truncate">{user.email}</p>
                </div>
              </div>
            </div>
          )}
          <button 
            onClick={onLogout}
            className="w-full text-left text-xs text-indigo-300 hover:text-white flex items-center space-x-2 transition-colors"
          >
            <Icons.Logout />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Nav */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-indigo-900 text-white p-4 flex justify-between items-center z-50">
          <h1 className="text-lg font-bold">Hadirin AI</h1>
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => setActiveView(item.id)}
                className={activeView === item.id ? 'text-white' : 'text-indigo-400'}
              >
                <item.icon />
              </button>
            ))}
            <button onClick={onLogout} className="text-indigo-400">
              <Icons.Logout />
            </button>
          </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden pt-16 md:pt-0">
        <header className="bg-white border-b border-slate-200 px-8 py-4 hidden md:block">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-slate-800 capitalize">{activeView.replace('-', ' ')}</h2>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-500 font-medium">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              {user && (
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-800">{user.displayName}</p>
                    <p className="text-[10px] text-slate-500">Guru / Pengajar</p>
                  </div>
                  <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-slate-200" />
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
