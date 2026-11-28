/* navigation */
const tabFor = {
  home: 'home',
  tiket: 'tiket',
  notif: 'notif',
  akun: 'akun',
  wl: 'wl',
  'wl-onb': 'wl',
  'wl-trip': 'wl',
  'wl-qr': 'wl',
  'wl-hist': 'wl',
  'wl-rate': 'wl',
  'wl-pick': 'wl',
  'wl-late': 'wl',
  hr: 'wl',
  drv: 'wl',
  ops: 'wl',
};
function go(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('on'));
  const el = $('s-' + id);
  el.classList.add('on');
  el.scrollTop = 0;
  document
    .querySelectorAll('.nav button')
    .forEach((b) => b.classList.toggle('on', b.dataset.t === tabFor[id]));
}
const roleScreen = { emp: 'wl', hr: 'hr', drv: 'drv', ops: 'ops' };
function openWL() {
  if (!activated && wlMode === 'emp') {
    go('wl-onb');
  } else {
    go(roleScreen[wlMode]);
  }
}
/* Switch between the four sides of WorkLink: employee, HR, driver, KAI control centre */
function role(r) {
  wlMode = r;
  if (r !== 'emp') activated = true;
  renderRoles();
  go(roleScreen[r]);
}
const mode = role;
function renderRoles() {
  const L = [
    ['emp', 'Karyawan'],
    ['hr', 'HR'],
    ['drv', 'Sopir'],
    ['ops', 'Kendali KAI'],
  ];
  document.querySelectorAll('.roles').forEach((el) => {
    el.innerHTML = L.map(
      ([k, t]) => `<button class="${k === wlMode ? 'on' : ''}" onclick="role('${k}')">${t}</button>`,
    ).join('');
  });
  document
    .querySelectorAll('.sideroles button')
    .forEach((b, i) => b.classList.toggle('on', L[i][0] === wlMode));
}

/* toast & sheet */
let tt;
function toast(msg) {
  const t = $('toast');
  t.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ED6B23" stroke-width="2.4" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>' +
    msg;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('on'), 2600);
}
const S = {
  cari: ['Cari', 'Cari stasiun, kereta, atau fitur. Contoh: "Tanjung Barat", "WorkLink", "Taksaka".'],
  antarkota: [
    'Kereta Antar Kota',
    'Fitur yang sudah ada di Access by KAI: pesan tiket kereta jarak jauh, pilih kursi, connecting train, transfer tiket, dan registrasi face recognition boarding.',
  ],
  lokal: ['Kereta Lokal', 'Fitur yang sudah ada: pemesanan tiket kereta lokal dan jadwal perjalanan.'],
  commuter: [
    'Commuter Line',
    'Fitur yang sudah ada: beli tiket Commuter Line dan tampilkan QR untuk masuk gerbang. Dengan WorkLink, jam tap-in KRL dipakai untuk menyiapkan kursi shuttle dan menentukan tarif.<br><br><button class="btn p" onclick="closeSheet();openWL()">Buka WorkLink</button>',
  ],
  commuterqr: [
    'Tiket Commuter Line',
    'Bogor → Tanjung Barat · Hari ini.<br>Tunjukkan QR di gerbang. Jam tap-in otomatis menyiapkan kursimu di shuttle WorkLink.<br><svg viewBox="0 0 29 29" width="160" height="160" style="display:block;margin:12px auto" id="qrSmall" shape-rendering="crispEdges"></svg>',
  ],
  bandara: ['KA Bandara', 'Fitur yang sudah ada: tiket kereta bandara Soekarno-Hatta dan bandara lain.'],
  tracking: [
    'Live Tracking',
    'Fitur yang sudah ada: melihat posisi kereta secara real time. WorkLink memakai data yang sama untuk menyiapkan shuttle 5 menit sebelum kereta tiba.',
  ],
  planner: ['Trip Planner', 'Fitur yang sudah ada: merencanakan perjalanan wisata beserta akomodasinya.'],
  hotel: ['Hotel', 'Fitur yang sudah ada: reservasi hotel langsung dari aplikasi.'],
  porter: ['E-Porter', 'Fitur yang sudah ada: pesan jasa porter untuk membawa barang di stasiun.'],
  ppob: ['Pulsa & Tagihan', 'Fitur yang sudah ada: pembelian pulsa, paket data, dan token listrik.'],
  railpoint: [
    'RailPoint',
    'Fitur yang sudah ada: kumpulkan poin dari pembelian tiket, tukar dengan tiket atau di merchant mitra KAI. WorkLink menambah poin di setiap perjalanan yang selesai dinilai.',
  ],
  karbon: [
    'Jejak Karbon',
    'Fitur yang sudah ada: estimasi emisi tiap perjalanan kereta dibanding kendaraan pribadi. WorkLink mengubah data ini menjadi laporan emisi Scope 3 bulanan untuk perusahaan.<div class="kv"><div>Bulan ini<b>−18 kg CO₂</b></div><div>Dibanding<b>ojol motor</b></div></div>',
  ],
  bantuan: [
    'Standar layanan WorkLink',
    '• Shuttle siaga di bay 5 menit sebelum KRL tiba.<br>• KRL telat: shuttle menunggu maksimal 10 menit. Lebih dari itu, kursimu pindah otomatis (&lt;2 menit) dan bukti telat dikirim ke HR.<br>• Shuttle mogok atau penuh: unit cadangan maksimal 15 menit.<br>• Banjir atau jalan ditutup: rute alternatif, ETA baru maksimal 15 menit.<br>• QR tidak bisa: tap kartu KMT di perangkat sopir.<br>• Keluhan ditangani maksimal 24 jam.<br><br><button class="btn p" onclick="closeSheet();toast(\'Laporan dibuat, pusat kendali akan menghubungimu (simulasi).\')">Laporkan masalah</button>',
  ],
  umum: [
    'Penumpang umum',
    'Kantormu belum jadi mitra WorkLink? Kamu tetap bisa naik shuttle di kursi yang kosong, bayar sendiri lewat dompet digital di Access by KAI.<div class="kv"><div>Jam sibuk<b>' +
      rp(CONFIG.fare.publicPeak) +
      '</b></div><div>Luar jam sibuk<b>' +
      rp(CONFIG.fare.publicOff) +
      '</b></div></div><p class="small" style="margin-top:8px">Karyawan perusahaan mitra tetap diprioritaskan. Ajak HR-mu daftar agar perjalananmu dibayar kantor.</p>',
  ],
  lapor: [
    'Lapor gangguan',
    'Laporan langsung masuk ke pusat kendali dan memicu SOP gangguan.<br><br>' +
      [
        ['Shuttle mogok', 'Unit pengganti dikirim, target ≤15 menit'],
        ['Banjir / jalan ditutup', 'Rute alternatif disetujui, ETA baru ke penumpang'],
        ['Shuttle penuh', 'Unit cadangan masuk, headway jadi 5 menit'],
        ['QR / aplikasi bermasalah', 'Pakai manifest offline & tap kartu'],
      ]
        .map(
          ([a, b]) =>
            `<button class="opt" style="width:100%;text-align:left" onclick="closeSheet();toast('${a}: dilaporkan ke pusat kendali (simulasi)')"><div><b>${a}</b><small>${b}</small></div></button>`,
        )
        .join(''),
  ],
};
function sheet(k) {
  const [h, p] = S[k];
  $('sheet').innerHTML = '<div class="grab"></div><h3>' + h + '</h3><p>' + p + '</p>';
  $('sheetBg').classList.add('on');
  if (k === 'commuterqr') drawQR('qrSmall', 7);
}
function closeSheet() {
  $('sheetBg').classList.remove('on');
}
