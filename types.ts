
export enum AttendanceStatus {
  HADIR = 'Hadir',
  SAKIT = 'Sakit',
  IZIN = 'Izin',
  ALPA = 'Alpa'
}

export interface Student {
  nis: string;
  nama: string;
  kelas: string;
}

export interface AttendanceRecord {
  id: string;
  timestamp: string;
  tanggal: string;
  nis: string;
  nama: string;
  kelas: string;
  status: AttendanceStatus;
  keterangan: string;
}

export type View = 'dashboard' | 'absensi' | 'murid' | 'log' | 'ai';
