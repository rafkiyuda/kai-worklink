/* Tutorial langkah demi langkah: memandu juri dari aktivasi sampai pusat kendali */
let touring = false,
  tourIdx = 0;
const tourSteps = [
  {
    t: 'Selamat datang di KAI WorkLink',
    d: 'Ini aplikasi Access by KAI yang sudah ada. WorkLink hadir sebagai menu baru, jadi karyawan tidak perlu aplikasi baru.',
    run: () => {
      wlMode = 'emp';
      renderRoles();
      go('home');
    },
    el: '.mi.wl',
  },
  {
    t: '1. Aktivasi sekali saja',
    d: 'Email kerja otomatis dicocokkan dengan daftar dari HR. Tidak perlu kode, tarif dan titik shuttle langsung terpasang.',
    run: () => {
      go('wl-onb');
      onbGo(1);
    },
    el: '#compFound',
  },
  {
    t: '2. Atur rute dan pola kerja',
    d: 'Pilih stasiun asal, titik WorkLink (Tanjung Barat), dan pola kerja. Kursi disiapkan sesuai pola, tanpa pesan ulang tiap hari.',
    run: () => {
      go('wl-onb');
      onbGo(2);
    },
    el: '#to',
  },
  {
    t: '3. Tarif otomatis, dibayar kantor',
    d: 'Rp15.000 di jam sibuk, Rp12.000 di luar jam sibuk (−20%), dipilih dari jam tap-in KRL. Bagian karyawan Rp0.',
    run: () => {
      activated = true;
      wlMode = 'emp';
      renderRoles();
      go('wl');
    },
    el: '.float2 .card',
  },
  {
    t: '4. Pilih jam keberangkatan',
    d: 'Shuttle berangkat tiap 10 menit di jam sibuk, 12 kursi. Kursi diamankan sejak karyawan tap-in KRL.',
    run: () => go('wl-pick'),
    el: '.trip.pick.sel',
  },
  {
    t: '5. Pantau KRL dan shuttle',
    d: 'Posisi KRL dan shuttle terlihat di satu layar. Shuttle siaga di bay 5 menit sebelum KRL tiba.',
    run: () => {
      resetTrip();
      go('wl-trip');
      simStep();
      simStep();
    },
    el: '.livemap',
  },
  {
    t: '6. Kalau KRL telat',
    d: 'Shuttle menunggu maksimal 10 menit. Lebih dari itu, kursi pindah otomatis ke shuttle berikutnya dan bukti telat langsung dikirim ke HR.',
    run: () => {
      resetTrip();
      simDelay(12);
    },
    el: '#s-wl-late .card',
  },
  {
    t: '7. Naik pakai QR',
    d: 'QR berganti tiap 30 detik supaya tidak bisa dititipkan. HP mati? Tap kartu di perangkat sopir.',
    run: () => {
      resetTrip();
      go('wl-qr');
    },
    el: '#qr',
  },
  {
    t: '8. Tiba dan beri nilai',
    d: 'Ringkasan waktu, emisi, dan RailPoint. Rating masuk evaluasi mingguan operator.',
    run: () => {
      fillSummary();
      go('wl-rate');
    },
    el: '#s-wl-rate .stats',
  },
  {
    t: '9. Dashboard HR',
    d: 'Satu tagihan bulanan: tarif per perjalanan + biaya kemitraan Rp2,5 juta. Tanpa reimburse, lengkap dengan bukti telat dan laporan emisi.',
    run: () => role('hr'),
    el: '#s-hr .sec .card',
  },
  {
    t: '10. Aplikasi sopir',
    d: 'Sopir melihat manifest real-time, batas tunggu KRL, dan memindai QR. Ada cek P2H dan alkohol sebelum jalan.',
    run: () => role('drv'),
    el: '#manifest',
  },
  {
    t: '11. Pusat kendali KAI',
    d: 'Tim KAI memantau semua titik di satu layar. Peringatan otomatis memicu SOP gangguan.',
    run: () => role('ops'),
    el: '#opsAlerts',
  },
  {
    t: 'Sekarang coba sendiri',
    d: 'Pindah peran lewat tombol Karyawan · HR · Sopir · Kendali KAI. Buka tutorial lagi lewat tombol di bar oranye atas.',
    run: () => {
      resetTrip();
      wlMode = 'emp';
      renderRoles();
      go('home');
    },
    el: null,
  },
];
function tourShow() {
  const s = tourSteps[tourIdx];
  document.querySelectorAll('.tour-hl').forEach((e) => e.classList.remove('tour-hl'));
  closeSheet();
  s.run();
  $('toast').classList.remove('on');
  const last = tourIdx === tourSteps.length - 1;
  $('tour').innerHTML = `<div class="tour-top"><span>${tourIdx + 1} / ${tourSteps.length}</span><button onclick="tourEnd()">Lewati</button></div>
    <div class="tour-bar"><i style="width:${((tourIdx + 1) / tourSteps.length) * 100}%"></i></div>
    <b>${s.t}</b><p>${s.d}</p>
    <div class="tour-nav"><button class="btn s" ${tourIdx === 0 ? 'disabled' : ''} onclick="tourMove(-1)">Kembali</button><button class="btn p" onclick="${last ? 'tourEnd()' : 'tourMove(1)'}">${last ? 'Mulai coba' : 'Lanjut'}</button></div>`;
  $('tour').classList.add('on');
  if (s.el) {
    setTimeout(() => {
      const el = document.querySelector('.screen.on ' + s.el) || document.querySelector(s.el);
      if (!el) return;
      el.classList.add('tour-hl');
      const sc = el.closest('.screen');
      if (sc) {
        // keep the highlighted element visible above the tutorial card
        const top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
        const room = sc.clientHeight - ($('tour').offsetHeight + 24);
        sc.scrollTop = Math.max(0, Math.min(top - 12, top + el.offsetHeight - room));
      }
    }, 60);
  }
}
function tourMove(d) {
  tourIdx = Math.min(Math.max(tourIdx + d, 0), tourSteps.length - 1);
  tourShow();
}
function tourStart() {
  touring = true;
  tourIdx = 0;
  tourShow();
}
function tourEnd() {
  touring = false;
  $('tour').classList.remove('on');
  document.querySelectorAll('.tour-hl').forEach((e) => e.classList.remove('tour-hl'));
  if (tourIdx < tourSteps.length - 1) {
    tourIdx = tourSteps.length - 1;
    tourSteps[tourIdx].run();
  }
  $('toast').classList.remove('on');
}
