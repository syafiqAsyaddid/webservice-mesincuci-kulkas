import { FAQItem } from '@/types';

export const faqData: FAQItem[] = [
  {
    id: 'faq-cara-pesan',
    question: 'Bagaimana alur pemesanan jasa service panggilan?',
    answer:
      'Cukup klik tombol WhatsApp, lalu kirimkan format pemesanan berisi Nama, Alamat lengkap, merek, dan keluhan perangkat Anda. Kami menginformasikan rincian biaya kunjungan maupun jasa servis di awal, lalu selanjutnya teknisi kami akan mengonfirmasi ulang waktu/jam kunjungannya sebelum berangkat.',
    category: 'umum',
  },
  {
    id: 'faq-area',
    question: 'Wilayah mana saja yang dilayani?',
    answer:
      'Kami memfokuskan panggilan teknisi khusus untuk wilayah Kota & Kabupaten Bekasi, Jakarta Timur, dan Jakarta Selatan agar jadwal kedatangan lebih terukur.',
    category: 'wilayah',
  },
  {
    id: 'faq-jenis-alat',
    question: 'Jenis kulkas dan mesin cuci apa saja yang dapat diperbaiki?',
    answer: 'Untuk pendingin, kami menangani kulkas 1 pintu, 2 pintu, side by side, freezer box/standing, showcase minuman, dan chiller. Untuk mesin cuci, kami menangani segala jenis: front loading, top loading 1 tabung, 2 tabung (twin tub), serta mesin pengering (dryer).',
    category: 'umum',
  },
  {
    id: 'faq-jual-beli-tukar-tambah',
    question: 'Apakah menerima tukar tambah baru dan bekas untuk kulkas atau mesin cuci?',
    answer: 'Ya, kami menerima tukar tambah unit baru dan bekas serta pembelian kulkas maupun mesin cuci bekas segala kondisi. Kami juga menyediakan unit siap pakai berkualitas yang telah lolos uji kelayakan fungsi teknisi.',
    category: 'umum',
  },
  {
    id: 'faq-biaya-cek',
    question: 'Berapa biaya kunjungan dan pengecekan teknisi?',
    answer:
      'Untuk layanan panggilan standar, biaya kunjungan dan pengecekan di lokasi adalah Rp 175.000. Estimasi biaya perbaikan maupun penggantian sparepart (jika ada komponen yang perlu diganti) selalu disampaikan secara terbuka dan disepakati terlebih dahulu di lokasi sebelum dikerjakan.',
    category: 'biaya',
  },
  {
    id: 'faq-merek',
    question: 'Merek apa saja yang dapat ditangani?',
    answer:
      'Kami berpengalaman menangani unit merek prioritas seperti LG, Samsung, dan Electrolux (baik tipe inverter, side-by-side, maupun front loading), serta berbagai merek lain seperti Sharp, Panasonic, Polytron, Aqua, Toshiba, Modena, Bosch, Gea, dan RSA. D\'cool Technical Service adalah layanan panggilan independen dan bukan pusat servis resmi merek tertentu.',
    category: 'kulkas',
  },
];
