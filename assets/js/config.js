/*
 * KAI WorkLink prototype configuration.
 * Angka disamakan dengan pitch deck (Base Case model keuangan tim). Ubah di sini, semua layar ikut berubah.
 * Semua nilai adalah ilustrasi.
 */
const CONFIG = {
  company: {
    name: 'PT Maju Sejahtera',
    emailDomain: 'majusejahtera.co.id',
    office: 'Kantor PT Maju Sejahtera, TB Simatupang',
  },
  // Rute demo (deck Peron 7: Bogor ke Tanjung Barat, 70 menit)
  route: { from: 'Bogor', station: 'Tanjung Barat', bay: 'Bay B2', km: 3, driveMin: 12 },
  // Tarif shuttle per perjalanan (deck Peron 6 & Appendix 5)
  fare: {
    partnerPeak: 15000, // karyawan mitra, jam sibuk (dibayar kantor)
    partnerOff: 12000, // karyawan mitra, luar jam sibuk (-20%)
    publicPeak: 19000, // penumpang umum, bayar sendiri
    publicOff: 15000,
  },
  partnershipFee: 2500000, // biaya kemitraan per perusahaan per bulan
  // KRL: tarif resmi, dibayar karyawan seperti biasa. Set billedToCompany: true
  // kalau tim memutuskan tiket KRL ikut ditagih ke kantor.
  krl: { fare: 5000, billedToCompany: false },
  // Jam sibuk dalam menit dari tengah malam: 06.30–08.30 dan 16.30–18.30
  peak: [
    [390, 510],
    [990, 1110],
  ],
  serviceHours: { start: '06.00', end: '21.00' },
  shuttle: { seats: 12, waitMax: 10, standby: 5, headwayPeak: 10, unitsPerPoint: 8 },
  // Bulan demo untuk karyawan yang login (pola kerja Flex)
  month: { workDays: 22, tripsOff: 42, tripsPeak: 2 },
  // Contoh tagihan HR (deck Appendix 6): 7 karyawan jam sibuk + 2 karyawan fleksibel, 22 hari, pp
  hr: { peakEmployees: 7, offEmployees: 2, workDays: 22 },
};

/* Format a number as Rupiah, e.g. 7500 -> "Rp7.500" */
function rp(n) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID');
}

/* Monthly bill for the demo employee, derived from CONFIG */
function billing() {
  const m = CONFIG.month,
    f = CONFIG.fare;
  const trips = m.tripsOff + m.tripsPeak;
  const off = m.tripsOff * f.partnerOff;
  const peak = m.tripsPeak * f.partnerPeak;
  const krl = trips * CONFIG.krl.fare;
  const shuttle = off + peak;
  const company = shuttle + (CONFIG.krl.billedToCompany ? krl : 0);
  return { trips, off, peak, shuttle, krl, company, employee: 0 };
}

/* Monthly invoice for the HR demo company */
function hrBilling() {
  const h = CONFIG.hr,
    f = CONFIG.fare;
  const peak = h.peakEmployees * 2 * h.workDays * f.partnerPeak;
  const off = h.offEmployees * 2 * h.workDays * f.partnerOff;
  const total = peak + off + CONFIG.partnershipFee;
  const employees = h.peakEmployees + h.offEmployees;
  return { peak, off, fee: CONFIG.partnershipFee, total, employees, perEmployee: (peak + off) / employees };
}
