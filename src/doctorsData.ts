import { Doctor } from './types';

export const doctorsList: Doctor[] = [
  {
    id: 'dr-01',
    name: 'Prof. Dr. dr. Idrus Alwi, Sp.PD, K-KV, FACC',
    specialty: 'Pusat Jantung Terpadu',
    schedule: ['Senin (09:00 - 12:00)', 'Rabu (13:00 - 16:00)', 'Jumat (09:00 - 12:00)'],
    avatar: '👨‍⚕️',
    experience: '32 Tahun',
    alumnus: 'Universitas Indonesia'
  },
  {
    id: 'dr-02',
    name: 'Dr. dr. Muhammad Yamin, Sp.JP(K), FIHA',
    specialty: 'Pusat Jantung Terpadu',
    schedule: ['Selasa (10:00 - 13:00)', 'Kamis (14:00 - 17:00)'],
    avatar: '👨‍⚕️',
    experience: '24 Tahun',
    alumnus: 'Universitas Indonesia'
  },
  {
    id: 'dr-03',
    name: 'dr. Al Rasyid, Sp.S(K)',
    specialty: 'Neuroscience (Saraf)',
    schedule: ['Senin (13:00 - 16:00)', 'Kamis (09:00 - 12:00)'],
    avatar: '🧠',
    experience: '19 Tahun',
    alumnus: 'Universitas Indonesia'
  },
  {
    id: 'dr-04',
    name: 'Prof. Dr. dr. Soehartati Gondhowiardjo, Sp.Rad(K)',
    specialty: 'Pusat Kanker Terpadu',
    schedule: ['Selasa (08:00 - 11:00)', 'Jumat (13:00 - 16:00)'],
    avatar: '👩‍⚕️',
    experience: '28 Tahun',
    alumnus: 'Universitas Indonesia'
  },
  {
    id: 'dr-05',
    name: 'dr. Ponco Birowo, Sp.U(K), Ph.D',
    specialty: 'Bedah Robotik',
    schedule: ['Rabu (09:00 - 12:00)', 'Kamis (13:00 - 16:00)'],
    avatar: '🦾',
    experience: '18 Tahun',
    alumnus: 'Universitas Indonesia / Hannover Medical School'
  },
  {
    id: 'dr-06',
    name: 'Dr. dr. Rinawati Rohsiswatmo, Sp.A(K)',
    specialty: 'Kesehatan Ibu & Anak',
    schedule: ['Senin (09:00 - 12:00)', 'Rabu (09:00 - 12:00)', 'Jumat (13:00 - 15:00)'],
    avatar: '👩‍⚕️',
    experience: '26 Tahun',
    alumnus: 'Universitas Indonesia'
  }
];

export const specialtyList = [
  'Pusat Jantung Terpadu',
  'Neuroscience (Saraf)',
  'Pusat Kanker Terpadu',
  'Bedah Robotik',
  'Kesehatan Ibu & Anak',
  'Poliklinik Umum'
];
