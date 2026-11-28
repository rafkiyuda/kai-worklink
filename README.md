# KAI WorkLink – Prototipe Mobile

Prototipe konsep **KAI WorkLink** sebagai fitur baru di dalam aplikasi Access by KAI, dibuat oleh **Team LDR (BINUS University)** untuk Business Plan Competition ITB Insight 2026.

> Prototipe konsep, bukan aplikasi resmi PT Kereta Api Indonesia (Persero). Seluruh data, harga, dan nama perusahaan adalah contoh.

| Beranda | Aktivasi | WorkLink | Pilih jam |
| --- | --- | --- | --- |
| ![Beranda](docs/screenshots/home.png) | ![Aktivasi](docs/screenshots/wl-onb.png) | ![WorkLink](docs/screenshots/wl.png) | ![Pilih jam](docs/screenshots/wl-pick.png) |
| **Pantau** | **KRL telat** | **QR Shuttle** | **Tiba & nilai** |
| ![Pantau](docs/screenshots/wl-trip.png) | ![KRL telat](docs/screenshots/wl-late.png) | ![QR](docs/screenshots/wl-qr.png) | ![Nilai](docs/screenshots/wl-rate.png) |
| **Riwayat & tagihan** | **Dashboard HR** | **Aplikasi sopir** | **Pusat kendali KAI** |
| ![Riwayat](docs/screenshots/wl-hist.png) | ![HR](docs/screenshots/hr.png) | ![Sopir](docs/screenshots/drv.png) | ![Kendali](docs/screenshots/ops.png) |

## Konsep singkat

KAI WorkLink adalah paket langganan perjalanan kerja: KRL ditambah shuttle dari stasiun ke kantor, dalam satu akun Access by KAI, ditagih ke perusahaan. Angka di prototipe disamakan dengan pitch deck (Base Case model keuangan tim):

- Tarif shuttle karyawan mitra **Rp15.000 jam sibuk / Rp12.000 luar jam sibuk** (−20%), dibayar kantor; bagian karyawan Rp0. Tarif dipilih otomatis dari jam tap-in KRL (luar jam sibuk = tap-in sebelum 06.30 atau sesudah 08.30).
- Penumpang umum **Rp19.000 / Rp15.000**, bayar sendiri, mengisi kursi kosong.
- Biaya kemitraan **Rp2,5 juta per perusahaan per bulan**. Contoh tagihan HR: 7 karyawan jam sibuk + 2 fleksibel = **Rp8.176.000**.
- Shuttle HiAce 12 kursi, layanan 06.00–21.00, siaga 5 menit sebelum KRL tiba, menunggu KRL maksimal 10 menit. KRL telat lebih dari itu: kursi pindah otomatis (<2 menit) dan bukti telat dikirim ke HR.
- Rute demo: Bogor → Tanjung Barat (Bay B2) → kantor di TB Simatupang, ±70 menit.

## Menjalankan

Tidak perlu instalasi atau build.

- **Lokal:** buka `index.html` langsung di browser. Di laptop, tampilan muncul dalam bingkai ponsel di tengah layar; di HP, tampilan memenuhi layar.
- **Online (GitHub Pages):** di repo ini buka **Settings → Pages**, pada *Build and deployment* pilih **Source: GitHub Actions**. Setiap push ke `main` akan otomatis dideploy oleh `.github/workflows/pages.yml`.

Layar tertentu bisa dibuka langsung lewat hash URL: `#wl`, `#wl-onb`, `#wl-pick`, `#wl-trip`, `#wl-qr`, `#wl-hist`, `#wl-rate`, `#hr`, `#drv`, `#ops`. State demo untuk tangkapan layar: `#wl-onb2`, `#wl-onb3`, `#wl-trip-live` (shuttle siap), `#wl-trip-delay` (KRL telat 4 menit, shuttle menunggu), `#wl-late` (KRL telat 12 menit, kursi pindah).

Panel prototipe (flowchart alur dan 10 tangkapan layar fitur) ada di `docs/panel/`.

## Alur yang bisa dicoba

Saat dibuka, **tutorial 13 langkah** langsung berjalan dan memandu dari aktivasi sampai pusat kendali (bisa dilewati, dan dibuka lagi lewat tombol **▶ Tutorial** di bar oranye). Setelah itu pengguna bisa berganti peran lewat tombol **Karyawan · HR · Sopir · Kendali KAI** di dalam WorkLink. Hash URL tidak memicu tutorial.

**Karyawan** (deck Appendix 5)
1. **Aktivasi** – email kerja dicocokkan dengan daftar HR, titik & tarif langsung terpasang, pilih pola kerja (Flex, Reguler, Hybrid), persetujuan data. Email kantor yang belum terdaftar diarahkan ke jalur penumpang umum.
2. **Beranda WorkLink** – status jam sibuk, tarif jam sibuk vs luar jam sibuk, jadwal hari ini, ringkasan bulan.
3. **Pilih jam** – keberangkatan tiap 10 menit, sisa kursi dari 12, kursi diamankan sejak tap-in KRL.
4. **Pantau** – posisi KRL dan shuttle dalam satu layar, simulasi KRL telat 4 menit (shuttle menunggu) dan 12 menit (kursi pindah).
5. **QR shuttle** – kode berganti tiap 30 detik, tap kartu sebagai cadangan.
6. **KRL telat** – kursi pindah otomatis, shuttle cadangan, bukti telat ke HR.
7. **Tiba & nilai** – ringkasan waktu, emisi, RailPoint, rating untuk evaluasi mingguan.

**HR perusahaan** – tagihan bulanan rinci (invoice tgl 1, jatuh tempo tgl 5), karyawan aktif, ketepatan tiba, bukti telat KRL, laporan emisi Scope 3, status kemitraan.

**Sopir** – P2H & cek alkohol, keberangkatan berikutnya, batas tunggu KRL, manifest real-time, pindai QR, lapor gangguan.

**Pusat kendali KAI** – ketepatan vs SLA ≥95%, okupansi, peringatan otomatis (KRL telat >10 menit, shuttle telat >5 menit, kursi penuh 2 kali), status per titik, armada 8 HiAce per titik, unit economics per titik.

## Struktur proyek

```
kai-worklink/
├── index.html                 # kerangka halaman dan markup tiap layar
├── manifest.webmanifest       # bisa di-"Add to Home Screen" di HP
├── assets/
│   ├── css/
│   │   ├── base.css           # token warna, reset, bingkai ponsel
│   │   ├── components.css     # navigasi, header, kartu, tombol, form
│   │   └── worklink.css       # layar WorkLink, perjalanan, QR, HR
│   ├── js/
│   │   ├── config.js          # tarif, kemitraan, jam sibuk, data bulan (ubah di sini)
│   │   ├── state.js           # state global dan helper DOM
│   │   ├── ui.js              # navigasi layar, toast, bottom sheet fitur Access by KAI
│   │   ├── onboarding.js      # aktivasi via email kerja
│   │   ├── journey.js         # simulasi perjalanan dan keterlambatan KRL
│   │   ├── qr.js              # QR shuttle yang berganti otomatis
│   │   ├── notifications.js   # daftar notifikasi
│   │   ├── history.js         # riwayat perjalanan
│   │   ├── rating.js          # ulasan setelah tiba
│   │   ├── hr.js              # dashboard HR: grafik, daftar karyawan, bukti telat
│   │   ├── pick.js            # pilih keberangkatan
│   │   ├── driver.js          # aplikasi sopir: manifest & pindai QR
│   │   ├── ops.js             # pusat kendali KAI
│   │   ├── tour.js            # tutorial langkah demi langkah
│   │   └── main.js            # jam, status jam sibuk, binding konfigurasi, inisialisasi
│   └── img/icon.svg
├── docs/screenshots/          # tangkapan layar untuk proposal dan pitch deck
└── .github/workflows/pages.yml
```

## Mengubah angka

Semua tarif dan asumsi ada di `assets/js/config.js`:

```js
fare: { partnerPeak: 15000, partnerOff: 12000, publicPeak: 19000, publicOff: 15000 },
partnershipFee: 2500000,                 // biaya kemitraan per perusahaan per bulan
krl: { fare: 5000, billedToCompany: false }, // true = tiket KRL ikut ditagih ke kantor
peak: [[390, 510], [990, 1110]],         // jam sibuk (06.30–08.30, 16.30–18.30)
hr: { peakEmployees: 7, offEmployees: 2, workDays: 22 }, // contoh tagihan HR
```

Tarif di beranda WorkLink, pilihan jam, QR, riwayat, dan tagihan HR akan ikut berubah.
