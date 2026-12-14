import { BusinessConfig } from '@/types';

export const businessInfo: BusinessConfig = {
  name: "D'cool technical service",
  tagline: 'Service dan Perbaikan Kulkas dan Mesin Cuci | Menerima Tukar Tambah Baru dan Bekas',
  whatsappNumber: '6285287308841',
  displayPhone: '0852-8730-8841',
  operatingHours: 'Senin - Sabtu: 08.00 - 18.00 WIB (Kunjungan sesuai jadwal konfirmasi)',
  coverageSummary: 'Melayani panggilan ke wilayah Bekasi, Jakarta Timur, dan Jakarta Selatan.',
  address: 'Jln. Antara no 371, Pondok Gede, Kota Bekasi, Jawa Barat',
};

export const servicePricing = {
  visitFee: 175000,
  visitFeeFormatted: 'Rp 175.000',
  sparepartNote: 'di luar sparepart jika ada komponen yang perlu diganti',
  estimationNote:
    'Estimasi biaya perbaikan dan sparepart (jika ada penggantian) disampaikan terbuka di lokasi sebelum pengerjaan.',
  confirmationNote:
    'Selanjutnya teknisi akan konfirmasi ulang perihal waktu dan jam kunjungannya sebelum berangkat.',
  shortSummary:
    'Biaya kunjungan & pengecekan Rp 175.000. Estimasi biaya perbaikan & sparepart diinfokan terbuka setelah pengecekan di lokasi.',
} as const;
