# Blueprint Operasional Google Ads & Conversion Tracking — D'cool Technical Service

Dokumen ini adalah panduan teknis siap *copy-paste* yang disusun berdasarkan hasil riset kebijakan Google Ads, audit kode website, serta keputusan final sesi `/grill-me`:
- **Anggaran Harian:** `< Rp25.000/hari` (mode super hemat, anti-boncos).
- **Struktur:** 1 Kampanye **Penelusuran (Search)** dengan **3 Grup Iklan** per merek (`LG`, `Samsung`, `Electrolux`), masing-masing mengarah langsung ke halaman spesialis merek (`/merek/lg`, `/merek/samsung`, `/merek/electrolux`).
- **Tarif & Posisi Layanan:** Hanya mencantumkan **Biaya Kunjungan Rp 175.000** (angka Rp 250.000 sudah dihapus total dari website maupun materi iklan), **Teknisi Berpengalaman**, dan status **Teknisi Independen** (bukan pusat servis resmi pabrikan).
- **Jadwal Tayang:** Setiap hari (**Senin – Minggu**), pukul **07.30 – 20.00 WIB**.
- **Nomor Kontak (`0852-8730-8841`):** Menggunakan WhatsApp reguler → aktifkan **Aset Panggilan Telepon** di Google Ads (klik WA dialirkan melalui landing page website yang sudah punya pelacakan konversi).

> **Domain Produksi Terverifikasi (Vercel):** Seluruh URL di bawah sudah menggunakan domain produksi aktif Anda yaitu `https://www.dcooltechnicalservice.com` (project Vercel `webservice-mesincuci-kulkas`).

---

## 1. Pengaturan Level Kampanye (Wajib Sama Persis)

Pastikan kampanye lama **`Campaign #1` (Performa Maksimal)** sudah dalam status **Dijeda (*Paused*)** permanen. Buat atau cek ulang kampanye **Penelusuran (Search)** dengan setelan berikut:

| Pengaturan | Nilai yang Harus Dipilih | Alasan Strategis |
| :--- | :--- | :--- |
| **Tujuan / Sasaran** | Prospek (*Leads*) → **Kunjungan situs** & **Panggilan telepon** | Fokus hanya pada kunjungan berkualitas dan telepon langsung. |
| **Jenis Kampanye** | **Penelusuran (Search) saja** | Tidak menyebar ke banner aplikasi/YouTube/Gmail. |
| **Jaringan (*Networks*)** | ❌ **Hapus centang** *Mitra Penelusuran*<br>❌ **Hapus centang** *Jaringan Display Google* | Mencegah 100% klik murah sampah (Rp75/klik) dari banner & aplikasi game. |
| **AI Maksimal** | ❌ **MATIKAN / Nonaktif** | Mencegah Google mengarang kata kunci & deskripsi sendiri di luar kontrol. |
| **Strategi Bidding** | **Maksimalkan Klik** + centang **Batas bid CPC maks: `Rp2.500`** *(naikkan ke `Rp3.000` hanya jika setelah 48 jam tayangan sangat sepi)* | Dengan budget `< Rp25.000/hari`, jangan pakai *Maximize Conversions* sebelum punya minimal 20–30 konversi valid/bulan. |
| **Anggaran Harian** | Sesuai kesepakatan (`Rp15.000` – `Rp24.000/hari`) | Menjaga ritme 5–10 klik pencari jasa serius per hari. |
| **Lokasi Target** | **Kota Bekasi**, **Kabupaten Bekasi**, **Jakarta Timur**, **Jakarta Selatan** | Sesuai wilayah operasional website. |
| **Opsi Lokasi (PENTING!)** | Pilih **Kehadiran: Orang yang berada di atau sering berada di lokasi yang Anda targetkan** | Jangan pilih *Kehadiran atau minat* agar orang dari luar kota yang iseng mencari tidak memakan saldo. |
| **Bahasa** | **Indonesia** & **Inggris** | Banyak pengguna HP di Jakarta/Bekasi memakai pengaturan bahasa HP Inggris. |
| **Jadwal Iklan (*Ad Schedule*)** | **Senin – Minggu: `07.30 – 20.00 WIB`** | Jam `20.00 – 07.30 WIB` iklan mati otomatis agar saldo tidak habis saat admin tidur. |
| **Rotasi Iklan** | Optimalkan: Pilih iklan dengan performa terbaik | Default aman dari Google Ads. |
| **Perangkat (*Devices*)** | Biarkan semua aktif di minggu pertama. Jika setelah 7 hari klik dari **Komputer** tidak menghasilkan WA, pasang penyesuaian bid **Komputer `-30%`** hingga **`-50%`**. | 85–90% pencari teknisi rumah tangga menggunakan HP (*Mobile*). |

---

## 2. Struktur 3 Grup Iklan & Materi Iklan Siap Copy-Paste

Gunakan **Phrase Match (`"..."`)** dan **Exact Match (`[...]`)** saja. **Dilarang memakai Broad Match** (kata kunci tanpa tanda kutip atau kurung siku).

---

### Grup Iklan 1: `Service LG`

- **Final URL:** `https://www.dcooltechnicalservice.com/merek/lg`
- **Kata Kunci (Copy-Paste semua):**
  ```text
  "service kulkas lg"
  "jasa service kulkas lg"
  "tukang service kulkas lg"
  "service mesin cuci lg"
  "jasa service mesin cuci lg"
  [service kulkas lg terdekat]
  [service mesin cuci lg terdekat]
  ```

- **Judul Iklan / Headlines (Maksimal 30 karakter per baris — sudah dihitung pas):**
  1. `Service Kulkas & Mesin Cuci LG` *(30 karakter)*
  2. `Teknisi Independen Unit LG` *(26 karakter)*
  3. `Service Kulkas LG Panggilan` *(27 karakter)*
  4. `Service Mesin Cuci LG Bekasi` *(28 karakter)*
  5. `Teknisi Berpengalaman & Cepat` *(29 karakter)*
  6. `Biaya Kunjungan Rp 175.000` *(26 karakter)*
  7. `Bekasi, Jaktim & Jaksel` *(23 karakter)*
  8. `Pengerjaan Langsung di Rumah` *(28 karakter)*

- **Deskripsi Iklan / Descriptions (Maksimal 90 karakter per baris — sudah dihitung pas):**
  1. `Teknisi berpengalaman independen untuk kulkas & mesin cuci LG. Kunjungan Rp 175.000.` *(84 karakter)*
  2. `Pengerjaan langsung di tempat area Bekasi, Jaktim & Jaksel. Estimasi biaya transparan.` *(86 karakter)*
  3. `Melayani kulkas inverter, side-by-side & mesin cuci front loading LG. Chat WA sekarang.` *(87 karakter)*

---

### Grup Iklan 2: `Service Samsung`

- **Final URL:** `https://www.dcooltechnicalservice.com/merek/samsung`
- **Kata Kunci (Copy-Paste semua):**
  ```text
  "service kulkas samsung"
  "jasa service kulkas samsung"
  "tukang service kulkas samsung"
  "service mesin cuci samsung"
  "jasa service mesin cuci samsung"
  [service kulkas samsung terdekat]
  [service mesin cuci samsung terdekat]
  ```

- **Judul Iklan / Headlines (Maksimal 30 karakter per baris — sudah dihitung pas):**
  1. `Service Kulkas Samsung` *(22 karakter)*
  2. `Service Mesin Cuci Samsung` *(26 karakter)*
  3. `Teknisi Independen Samsung` *(26 karakter)*
  4. `Spesialis Inverter Samsung` *(26 karakter)*
  5. `Teknisi Berpengalaman & Cepat` *(29 karakter)*
  6. `Biaya Kunjungan Rp 175.000` *(26 karakter)*
  7. `Bekasi, Jaktim & Jaksel` *(23 karakter)*
  8. `Pengerjaan Langsung di Rumah` *(28 karakter)*

- **Deskripsi Iklan / Descriptions (Maksimal 90 karakter per baris — sudah dihitung pas):**
  1. `Teknisi berpengalaman independen unit kulkas & mesin cuci Samsung. Kunjungan Rp 175rb.` *(86 karakter)*
  2. `Pengerjaan langsung di tempat area Bekasi, Jaktim & Jaksel. Estimasi biaya transparan.` *(86 karakter)*
  3. `Spesialis Digital Inverter, Twin Cooling & EcoBubble Samsung. Chat WA jadwalkan cek.` *(84 karakter)*

---

### Grup Iklan 3: `Service Electrolux`

- **Final URL:** `https://www.dcooltechnicalservice.com/merek/electrolux`
- **Kata Kunci (Copy-Paste semua):**
  ```text
  "service kulkas electrolux"
  "jasa service kulkas electrolux"
  "service mesin cuci electrolux"
  "jasa service mesin cuci electrolux"
  "service dryer electrolux"
  [service mesin cuci electrolux terdekat]
  [service kulkas electrolux terdekat]
  ```

- **Judul Iklan / Headlines (Maksimal 30 karakter per baris — sudah dihitung pas):**
  1. `Service Kulkas Electrolux` *(25 karakter)*
  2. `Service Mesin Cuci Electrolux` *(29 karakter)*
  3. `Teknisi Independen Electrolux` *(29 karakter)*
  4. `Service Dryer & Front Loading` *(29 karakter)*
  5. `Teknisi Berpengalaman & Cepat` *(29 karakter)*
  6. `Biaya Kunjungan Rp 175.000` *(26 karakter)*
  7. `Bekasi, Jaktim & Jaksel` *(23 karakter)*
  8. `Pengerjaan Langsung di Rumah` *(28 karakter)*

- **Deskripsi Iklan / Descriptions (Maksimal 90 karakter per baris — sudah dihitung pas):**
  1. `Teknisi berpengalaman independen kulkas, mesin cuci & dryer Electrolux. Kunjungan 175rb.` *(88 karakter)*
  2. `Pengerjaan langsung di tempat area Bekasi, Jaktim & Jaksel. Estimasi biaya transparan.` *(86 karakter)*
  3. `Ahli front loading UltimateCare, dryer & kulkas NutriFresh. Chat WA jadwalkan kunjungan.` *(88 karakter)*

---

### Rencana Cadangan Kebijakan Merek (*Trademark Policy Fallback*)
Menurut kebijakan merek Google Ads, **kata kunci merek (LG, Samsung, Electrolux) selalu boleh dipasang**. Namun, kadang sistem otomatis Google membatasi iklan (*Memenuhi Syarat (Terbatas) — Merek Dagang*) jika nama merek ditulis langsung di **Judul Iklan**.

Jika salah satu grup iklan terkena pembatasan tersebut dan tayangannya macet:
- **Jangan hapus kata kuncinya.**
- Cukup ganti judul yang memuat nama merek dengan **3 Judul Cadangan Aman** ini (≤ 30 karakter):
  1. `Service Kulkas & Mesin Cuci` *(27 karakter)*
  2. `Teknisi Panggilan Independen` *(28 karakter)*
  3. `Spesialis Inverter & Otomatis` *(29 karakter)*
- Website tujuan (`/merek/lg`, `/merek/samsung`, `/merek/electrolux`) sudah dilengkapi kotak keterangan **Layanan Independen (Non-Authorized Service Center)** dan **transparansi biaya Rp 175.000** sesuai syarat halaman tujuan Google Ads.

---

## 3. Daftar Master Kata Kunci Negatif (Tingkat Kampanye)

Masuk ke **Audiens, kata kunci, dan konten → Kata kunci negatif penelusuran → klik `+` → Tambahkan ke: Kampanye**, lalu *copy-paste* seluruh daftar di bawah ini:

```text
harga
beli
baru
bekas
second
seken
toko
shopee
tokopedia
lazada
blibli
olx
promo
kredit
cicilan
diskon
spesifikasi
review
cara
sendiri
tutorial
youtube
kode error
manual
buku panduan
skema
wiring
pdf
gratis
loker
lowongan
gaji
kursus
pelatihan
belajar
jual sparepart
distributor
resmi
official
call center
customer service resmi
garansi pabrik
klaim garansi
pt lg
pt samsung
pt electrolux
service center resmi
depok
bogor
tangerang
tangsel
jakarta barat
jakbar
jakarta utara
jakut
jakarta pusat
jakpus
bandung
surabaya
semarang
jogja
yogyakarta
medan
bali
```

---

## 4. Aset Iklan (*Ad Assets / Extensions*)

Pasang aset berikut di tingkat **Kampanye** agar tampilan iklan di HP besar, meyakinkan, dan langsung memberi jalan pintas telepon:

### A. Aset Panggilan (*Call Asset*) — **WAJIB**
- **Nomor Telepon:** `0852-8730-8841` (Indonesia `+62`)
- **Jadwal Aset Panggilan:** Senin – Minggu, pukul `07.30 – 20.00 WIB`
- **Catatan Aset Pesan WhatsApp:** Karena nomor `0852-8730-8841` saat ini masih memakai WhatsApp reguler, fitur *WhatsApp Message Asset* belum diaktifkan di iklan. Jika nanti client berpindah ke **WhatsApp Business**, aset pesan WA ini bisa langsung ditambahkan.

### B. 4 Aset Sitelink (*Sitelink Assets*)
1. **Teks Sitelink:** `Service Kulkas Panggilan` *(24 karakter)*
   - **Deskripsi 1:** `Kulkas 1/2 pintu, inverter & SBS.` *(33 karakter)*
   - **Deskripsi 2:** `Pengecekan langsung oleh teknisi.` *(33 karakter)*
   - **URL Final:** `https://www.dcooltechnicalservice.com/layanan/service-kulkas`
2. **Teks Sitelink:** `Service Mesin Cuci` *(18 karakter)*
   - **Deskripsi 1:** `Front loading, top loading & dryer.` *(35 karakter)*
   - **Deskripsi 2:** `Ditangani teknisi berpengalaman.` *(32 karakter)*
   - **URL Final:** `https://www.dcooltechnicalservice.com/layanan/service-mesin-cuci`
3. **Teks Sitelink:** `Cakupan Wilayah Layanan` *(23 karakter)*
   - **Deskripsi 1:** `Bekasi, Jakarta Timur & Selatan.` *(32 karakter)*
   - **Deskripsi 2:** `Workshop di Pondok Gede, Bekasi.` *(32 karakter)*
   - **URL Final:** `https://www.dcooltechnicalservice.com/wilayah`
4. **Teks Sitelink:** `Pesan Jadwal via WhatsApp` *(25 karakter)*
   - **Deskripsi 1:** `Biaya kunjungan Rp 175.000.` *(27 karakter)*
   - **Deskripsi 2:** `Teknisi konfirmasi jam kedatangan.` *(34 karakter)*
   - **URL Final:** `https://www.dcooltechnicalservice.com/kontak`

### C. Aset Info Tambahan (*Callout Assets* — Maks 25 karakter)
- `Teknisi Berpengalaman` *(21)*
- `Biaya Kunjungan Rp175rb` *(23)*
- `Pengerjaan di Tempat` *(20)*
- `Teknisi Independen` *(18)*
- `Bekasi, Jaktim & Jaksel` *(23)*
- `Estimasi Biaya Transparan` *(25)*

### D. Aset Cuplikan Terstruktur (*Structured Snippets*)
- **Header:** `Layanan`
- **Nilai:**
  - `Service Kulkas Inverter`
  - `Service Mesin Cuci`
  - `Service Side by Side`
  - `Service Front Loading`

---

## 5. Panduan Pasang Conversion Tracking Google Ads + Vercel (Tanpa Coding Ulang)

Di kode website kamu (`lib/analytics.ts` & `components/analytics/AnalyticsProvider.tsx`), sistem pelacakan klik tombol **WhatsApp** dan klik **Telepon** **sudah tertanam otomatis**.

**Status Saat Ini di Vercel Production (`webservice-mesincuci-kulkas`):**
- ✅ `NEXT_PUBLIC_GOOGLE_ADS_ID` — **sudah terpasang**
- ✅ `NEXT_PUBLIC_GOOGLE_ADS_WA_SEND_TO` — **sudah terpasang**
- ⚪ `NEXT_PUBLIC_GOOGLE_ADS_PHONE_SEND_TO` — **belum terpasang** *(opsional, khusus untuk melacak klik tombol Telepon di website)*

Karena plugin **Vercel MCP** sudah terhubung, kita **tidak perlu membuka dashboard Vercel di browser**—kalau nanti mau menambah atau memperbarui variabel di atas setelah mengecek ID konversi di Google Ads, bisa langsung kita pasang lewat Vercel MCP dan *redeploy*.

### Langkah A: Buat 2 Tindakan Konversi di Google Ads
1. Buka dashboard **Google Ads** → menu kiri **Sasaran (Goals) → Konversi → Ringkasan**.
2. Klik **`+ Buat tindakan konversi`** → pilih **Situs web (Website)**.
3. Masukkan domain website produksi kamu → klik **Pindai**.
4. Di bagian bawah, pilih **`+ Tambahkan tindakan konversi secara manual`**:
   - **Konversi 1 (Tombol WA):**
     - **Pengoptimalan sasaran/kategori:** `Kontak` (*Contact*)
     - **Nama konversi:** `Klik WhatsApp Website`
     - **Nilai:** Pilih `Jangan gunakan nilai untuk tindakan konversi ini`
     - **Hitungan (*Count*):** Pilih **`Satu` (*One*)** *(wajib "Satu" agar 1 orang yang klik tombol WA 3 kali tetap dihitung 1 calon pelanggan, bukan 3!)*.
     - Klik **Selesai**.
   - **Konversi 2 (Tombol Telepon):**
     - Klik lagi **`+ Tambahkan tindakan konversi secara manual`**
     - **Kategori:** `Kontak` (*Contact*)
     - **Nama konversi:** `Klik Telepon Website`
     - **Nilai:** `Jangan gunakan nilai`
     - **Hitungan (*Count*):** **`Satu` (*One*)**
     - Klik **Selesai** → **Simpan dan lanjutkan**.
5. Di layar **Penyiapan Tag**, pilih tab **Gunakan tag Google** / **Pasang tag sendiri**:
   - Catat **ID Tag Google** yang berawalan `AW-`, contoh: `AW-123456789`.
   - Klik **Lihat cuplikan peristiwa (*See event snippet*)** untuk masing-masing konversi, lalu salin nilai `send_to`:
     - Contoh `Klik WhatsApp Website`: `AW-123456789/AbCdEfGhIjKlMn`
     - Contoh `Klik Telepon Website`: `AW-123456789/XyZ987654321`

### Langkah B: Pasang / Update di Vercel & Redeploy
1. Buka **Vercel Dashboard** → pilih project `webservice-mesincuci-kulkas` → **Settings → Environment Variables** *(atau langsung via Vercel MCP tanpa buka browser)*.
2. Pastikan 3 variabel berikut terpasang untuk environment **Production**:
   - `NEXT_PUBLIC_GOOGLE_ADS_ID` = `AW-123456789` *(sudah terpasang)*
   - `NEXT_PUBLIC_GOOGLE_ADS_WA_SEND_TO` = `AW-123456789/AbCdEfGhIjKlMn` *(sudah terpasang)*
   - `NEXT_PUBLIC_GOOGLE_ADS_PHONE_SEND_TO` = `AW-123456789/XyZ987654321` *(opsional — belum terpasang; tambahkan jika ingin melacak klik link `tel:` di website)*
3. **WAJIB jika ada perubahan Env Var:** Masuk ke tab **Deployments** di Vercel → klik titik tiga (`...`) pada deployment terbaru → pilih **Redeploy** *(karena variabel `NEXT_PUBLIC_*` baru terbaca saat proses build)*.

### Langkah C: Verifikasi Setelah Redeploy
1. Buka website produksi di browser (Chrome/Edge) → tekan `F12` → buka tab **Network** → ketik filter `google` atau `conversion`.
2. Klik salah satu tombol **WhatsApp** di website.
3. Pastikan muncul request ke `googleadservices.com/pagead/conversion/...` dengan status `200` (atau cek memakai ekstensi *Google Tag Assistant*).
4. **Aturan Penting:** Tetap gunakan strategi bidding **Maksimalkan Klik (Max CPC `Rp2.500–Rp3.000`)** sampai konversi di Google Ads minimal terkumpul **20–30 konversi valid per bulan**.

---

## 6. SOP Pemeliharaan Rutin & 8 Larangan Keras

### Checklist Rutin (Cukup 5 Menit Setiap 3 Hari)
1. Buka **Insight dan laporan → Istilah penelusuran (*Search terms*)**:
   - Lihat kata apa saja yang diketik orang sampai iklan muncul.
   - Jika ada kata aneh/tidak relevan (misal nama kota lain, merek yang tidak ditangani, atau pencari tutorial), langsung centang → **Tambahkan sebagai kata kunci negatif** (tingkat Kampanye).
2. Cek kolom **Status** di menu Iklan: pastikan tidak ada status *Ditolak* atau *Terbatas Merek Dagang* yang bikin tayangan 0.
3. Cek **CPC rata-rata**: untuk Search jasa service Bekasi/Jaksel/Jaktim, wajar di kisaran **Rp1.500 – Rp3.500/klik**. Jika masih muncul angka puluhan/ratusan rupiah (misal Rp75), artinya ada jaringan Display yang tidak sengaja aktif.
4. Cocokkan jumlah **Konversi Klik WA** di dashboard Google Ads dengan jumlah **chat masuk riil di HP admin**.

### 8 Larangan Keras (Agar Kesalahan Lama Tidak Terulang)
1. ❌ **Jangan pernah pakai tipe kampanye Performa Maksimal (*Performance Max*) atau *Smart Campaign*** untuk budget kecil.
2. ❌ **Jangan centang Jaringan Display Google maupun Mitra Penelusuran** di kampanye Search.
3. ❌ **Jangan aktifkan fitur AI Maksimal** saat membuat/mengedit kampanye Search.
4. ❌ **Jangan pakai Broad Match** (kata kunci polos tanpa `"..."` atau `[...]`).
5. ❌ **Jangan menuliskan kata `"Resmi"` atau `"Official"`** untuk mengklaim layanan D'cool pada iklan maupun teks layanan (kata `"resmi"` hanya boleh ada di kalimat sanggahan *"bukan pusat servis resmi merek..."*).
6. ❌ **Jangan mencantumkan tarif Rp 250.000** lagi di iklan maupun website (cukup Biaya Kunjungan **Rp 175.000**).
7. ❌ **Jangan jalankan iklan 24 jam nonstop** jika admin tidak standby balas WA tengah malam (pertahankan jadwal `07.30 – 20.00 WIB`).
8. ❌ **Jangan ubah strategi bidding terlalu sering** — beri waktu minimal 7 hari sebelum mengevaluasi atau menaikkan batas CPC.
