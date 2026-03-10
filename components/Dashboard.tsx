
import React, { useMemo } from 'react';
import { AttendanceRecord, AttendanceStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardProps {
  records: AttendanceRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ records }) => {
  const today = new Date().toISOString().split('T')[0];
  const todayRecords = records.filter(r => r.tanggal === today);

  const stats = useMemo(() => {
    const total = todayRecords.length || 1;
    const counts = {
      [AttendanceStatus.HADIR]: todayRecords.filter(r => r.status === AttendanceStatus.HADIR).length,
      [AttendanceStatus.SAKIT]: todayRecords.filter(r => r.status === AttendanceStatus.SAKIT).length,
      [AttendanceStatus.IZIN]: todayRecords.filter(r => r.status === AttendanceStatus.IZIN).length,
      [AttendanceStatus.ALPA]: todayRecords.filter(r => r.status === AttendanceStatus.ALPA).length,
    };
    return {
      counts,
      percentages: {
        Hadir: Math.round((counts[AttendanceStatus.HADIR] / total) * 100),
        Sakit: Math.round((counts[AttendanceStatus.SAKIT] / total) * 100),
        Izin: Math.round((counts[AttendanceStatus.IZIN] / total) * 100),
        Alpa: Math.round((counts[AttendanceStatus.ALPA] / total) * 100),
      }
    };
  }, [todayRecords]);

  const chartData = [
    { name: 'Hadir', value: stats.counts[AttendanceStatus.HADIR] },
    { name: 'Sakit', value: stats.counts[AttendanceStatus.SAKIT] },
    { name: 'Izin', value: stats.counts[AttendanceStatus.IZIN] },
    { name: 'Alpa', value: stats.counts[AttendanceStatus.ALPA] },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Hadir" value={stats.counts[AttendanceStatus.HADIR]} color="text-green-600" bgColor="bg-green-50" />
        <StatCard title="Sakit" value={stats.counts[AttendanceStatus.SAKIT]} color="text-blue-600" bgColor="bg-blue-50" />
        <StatCard title="Izin" value={stats.counts[AttendanceStatus.IZIN]} color="text-yellow-600" bgColor="bg-yellow-50" />
        <StatCard title="Alpa" value={stats.counts[AttendanceStatus.ALPA]} color="text-red-600" bgColor="bg-red-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Status Kehadiran Hari Ini</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Distribusi Kehadiran</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
               <span className="text-2xl font-bold text-slate-800">{todayRecords.length}</span>
               <span className="text-xs text-slate-400">Total</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color, bgColor }: { title: string; value: number; color: string; bgColor: string }) => (
  <div className={`p-6 rounded-xl shadow-sm border border-slate-200 bg-white`}>
    <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
    <div className="flex items-center justify-between">
      <h3 className={`text-3xl font-bold ${color}`}>{value}</h3>
      <div className={`p-2 rounded-lg ${bgColor}`}>
        <div className={`w-3 h-3 rounded-full ${color.replace('text', 'bg')}`}></div>
      </div>
    </div>
  </div>
);

export default Dashboard;
