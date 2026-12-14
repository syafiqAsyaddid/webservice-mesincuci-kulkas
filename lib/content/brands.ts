import { PriorityBrand } from '@/types';

export const priorityBrands: PriorityBrand[] = [
  {
    slug: 'lg',
    name: 'LG',
    fullLabel: 'Service Kulkas & Mesin Cuci LG',
    tagline: 'Linear Inverter, Smart Inverter & Direct Drive',
    summary:
      'Penanganan perbaikan panggilan untuk berbagai tipe kulkas LG (1 pintu, 2 pintu, Linear Inverter, Side-by-Side, Door-in-Door) dan mesin cuci LG (Front Loading Direct Drive / AI DD, Top Loading Smart Inverter, 2 Tabung) di Bekasi, Jakarta Timur, dan Jakarta Selatan.',
    kulkasFocus: {
      models: [
        'Kulkas LG 1 Pintu & 2 Pintu Konvensional',
        'Kulkas LG Smart Inverter & Linear Inverter',
        'Kulkas LG Side-by-Side & Door-in-Door',
        'Freezer Rak LG',
      ],
      commonSymptoms: [
        'Ruang chiller bawah tidak dingin meskipun freezer masih berembun',
        'Lampu indikator PCB / modul inverter berkedip atau kulkas mati total',
        'Bunyi kipas evaporator kasar atau tertutup bunga es di ruang belakang',
        'Kompresor inverter tidak mau start atau tekanan freon R600a berkurang',
      ],
      technicalNotes:
        'Pemeriksaan mencakup pengukuran beban ampere kompresor inverter, pembacaan sinyal modul PCB, sensor thermistor suhu ruang, kipas motor DC, serta pengujian kebocoran jalur pipa dan pengisian refrigeran R134a / R600a.',
    },
    mesinCuciFocus: {
      models: [
        'LG Front Loading Direct Drive / AI DD',
        'LG Top Loading 1 Tabung Smart Inverter',
        'LG Twin Tub (2 Tabung)',
      ],
      commonSymptoms: [
        'Muncul kode error di panel display (OE, LE, dE, PE, UE)',
        'Air cucian tidak mau terbuang saat proses bilas atau spin',
        'Pintu front loading terkunci rapat atau gagal mengunci saat start',
        'Tabung tidak berputar atau putaran melemah saat beban penuh',
      ],
      technicalNotes:
        'Teknisi memeriksa motor penggerak Direct Drive dan sensor hall, pompa pembuangan (drain pump), door lock switch, water level sensor, katup water inlet, hingga modul kontrol utama langsung di rumah Anda.',
    },
    errorCodesNote:
      'Sering menangani kode kendala umum mesin cuci LG seperti OE (saluran/pompa pembuangan), dE (kunci pintu), PE (sensor level air), dan LE (beban motor), maupun pengecekan modul & kompresor kulkas LG Inverter.',
    seoTitle: 'Jasa Service Kulkas & Mesin Cuci LG Panggilan Bekasi, Jaktim & Jaksel',
    seoDescription:
      'Teknisi panggilan independen spesialis perbaikan kulkas LG Inverter, Side-by-Side, serta mesin cuci LG Direct Drive & Top Loading di Bekasi, Jakarta Timur, dan Jakarta Selatan. Biaya kunjungan Rp 175.000, estimasi biaya perbaikan transparan setelah pengecekan langsung di tempat.',
    seoKeywords: [
      'service kulkas lg bekasi',
      'service kulkas lg jakarta timur',
      'service kulkas lg jakarta selatan',
      'service mesin cuci lg bekasi',
      'service mesin cuci lg jakarta timur',
      'service mesin cuci lg jakarta selatan',
      'perbaikan kulkas lg inverter',
      'perbaikan mesin cuci lg front loading',
    ],
  },
  {
    slug: 'samsung',
    name: 'Samsung',
    fullLabel: 'Service Kulkas & Mesin Cuci Samsung',
    tagline: 'Digital Inverter, Twin Cooling & EcoBubble',
    summary:
      'Layanan teknisi panggilan langsung ke lokasi untuk kulkas Samsung (2 Pintu Digital Inverter, Twin Cooling Plus, Side-by-Side, SpaceMax) serta mesin cuci Samsung (Front Loading EcoBubble / QuickDrive dan Top Loading Wobble / Activ Dualwash) di Bekasi, Jakarta Timur, dan Jakarta Selatan.',
    kulkasFocus: {
      models: [
        'Kulkas Samsung 2 Pintu Digital Inverter & Twin Cooling Plus',
        'Kulkas Samsung Side-by-Side & SpaceMax Multidoor',
        'Kulkas Samsung 1 Pintu & Tipe Non-Inverter',
      ],
      commonSymptoms: [
        'Freezer bagian atas masih dingin namun pendingin bawah tidak terasa',
        'Es menumpuk di balik dinding evaporator akibat gangguan sistem defrost',
        'Kulkas mati total atau display panel suhu depan berkedip error',
        'Air menetes dari dalam laci atau di bawah bodi kulkas',
      ],
      technicalNotes:
        'Pemeriksaan difokuskan pada sensor suhu (thermistor), bimetal dan elemen pemanas defrost, kipas sirkulasi Twin Cooling, modul inverter Digital Inverter, serta uji tekanan freon dengan manifold gauge.',
    },
    mesinCuciFocus: {
      models: [
        'Samsung Front Loading EcoBubble & QuickDrive',
        'Samsung Top Loading 1 Tabung Wobble / Digital Inverter',
        'Samsung Mesin Cuci 2 Tabung',
      ],
      commonSymptoms: [
        'Display menampilkan kode 4E / 4C, 5E / 5C, dE / dC, atau UE',
        'Air tidak mau mengalir keluar saat proses peras (spin) maupun pembilasan',
        'Tombol power atau start di panel sentuh tidak merespons',
        'Bodi bergetar keras atau suara kasar pada bagian drum',
      ],
      technicalNotes:
        'Pengecekan meliputi modul PCB kontrol, pompa drain pembuangan, solenoid water inlet valve, door lock assembly, damper shock tabung, serta bearing dan v-belt penggerak.',
    },
    errorCodesNote:
      'Terbiasa memeriksa gejala kode umum mesin cuci Samsung (4E pasokan air, 5E pembuangan air, dE pengunci pintu, UE ketidakseimbangan drum) serta diagnosa jalur defrost dan modul pada kulkas Digital Inverter.',
    seoTitle: 'Jasa Service Kulkas & Mesin Cuci Samsung Panggilan Bekasi, Jaktim & Jaksel',
    seoDescription:
      'Teknisi panggilan independen untuk perbaikan kulkas Samsung Digital Inverter, Twin Cooling, dan mesin cuci Samsung EcoBubble / Top Loading di Bekasi, Jakarta Timur, dan Jakarta Selatan. Biaya kunjungan Rp 175.000, estimasi biaya perbaikan transparan setelah pengecekan langsung di tempat.',
    seoKeywords: [
      'service kulkas samsung bekasi',
      'service kulkas samsung jakarta timur',
      'service kulkas samsung jakarta selatan',
      'service mesin cuci samsung bekasi',
      'service mesin cuci samsung jakarta timur',
      'service mesin cuci samsung jakarta selatan',
      'perbaikan kulkas samsung digital inverter',
      'perbaikan mesin cuci samsung ecobubble',
    ],
  },
  {
    slug: 'electrolux',
    name: 'Electrolux',
    fullLabel: 'Service Kulkas & Mesin Cuci Electrolux',
    tagline: 'UltimateCare Front Loading, Dryer & NutriFresh',
    summary:
      'Perbaikan panggilan ke rumah, apartemen, maupun tempat usaha laundry untuk mesin cuci Electrolux (Front Loading UltimateCare / VaporCare, Top Loading), mesin pengering (Dryer Electrolux), serta kulkas Electrolux NutriFresh & Side-by-Side di area Bekasi, Jakarta Timur, dan Jakarta Selatan.',
    kulkasFocus: {
      models: [
        'Kulkas Electrolux NutriFresh Inverter 2 Pintu',
        'Kulkas Electrolux TasteSeal & UltimateTaste Multidoor',
        'Kulkas Electrolux Side-by-Side',
      ],
      commonSymptoms: [
        'Suhu kabinet kurang dingin atau tidak merata antara rak atas dan bawah',
        'Kompresor bekerja terus-menerus atau terdengar suara kipas tersangkut es',
        'Pintu kurang rapat akibat karet gasket melemah',
        'Unit tidak menyala atau indikator panel kontrol bermasalah',
      ],
      technicalNotes:
        'Penanganan mencakup pengecekan sirkulasi evaporator dan damper udara, motor fan kulkas inverter, modul kontrol utama, kelistrikan kompresor, serta pengukuran tekanan refrigeran menggunakan alat standar.',
    },
    mesinCuciFocus: {
      models: [
        'Electrolux Front Loading UltimateCare & VaporCare',
        'Electrolux Top Loading Otomatis',
        'Mesin Pengering Pakaian (Dryer) Electrolux Rumah & Laundry',
      ],
      commonSymptoms: [
        'Layar memunculkan kode E10, E20, E40, atau siklus berhenti di tengah jalan',
        'Pintu front loading tidak mau terbuka atau tidak mau terkunci (door lock)',
        'Air tersisa di dalam tabung dan tidak mau terbuang keluar',
        'Mesin pengering (dryer) berputar namun tidak panas atau belt drum putus',
      ],
      technicalNotes:
        'Pemeriksaan meliputi door lock switch, pompa pembuangan dan filter koin, valve pengisian air, modul kontrol PCB, seal karet pintu (bellow), hingga elemen pemanas (heater) dan thermostat pengering Electrolux.',
    },
    errorCodesNote:
      'Menangani keluhan kode error umum mesin cuci Electrolux seperti E10 (aliran air masuk), E20 (saluran buang / drain pump), E40 (pengunci pintu), serta kendala pemanas pada dryer dan kulkas NutriFresh.',
    seoTitle: 'Jasa Service Kulkas, Mesin Cuci & Dryer Electrolux Bekasi, Jaktim & Jaksel',
    seoDescription:
      'Teknisi panggilan independen spesialis mesin cuci Electrolux Front Loading, Dryer pengering, serta kulkas NutriFresh di Bekasi, Jakarta Timur, dan Jakarta Selatan. Biaya kunjungan Rp 175.000, estimasi biaya perbaikan transparan setelah pengecekan langsung di tempat.',
    seoKeywords: [
      'service mesin cuci electrolux bekasi',
      'service mesin cuci electrolux jakarta timur',
      'service mesin cuci electrolux jakarta selatan',
      'service dryer electrolux bekasi',
      'service kulkas electrolux bekasi',
      'service kulkas electrolux jakarta selatan',
      'perbaikan mesin cuci electrolux front loading',
    ],
  },
];
