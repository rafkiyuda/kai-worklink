/* Journey simulation: Bogor -> Tanjung Barat -> kantor (deck Peron 7 & Appendix 5) */
const steps = [
  ['Tap-in KRL di Bogor', '06.15', 'Jam tap-in tercatat otomatis. Tap-in sebelum 06.30, jadi berlaku tarif luar jam sibuk.'],
  ['Di dalam KRL', '06.16–07.02', 'Posisi KRL dipantau. Kursimu di shuttle sudah diamankan sejak tap-in.'],
  ['Shuttle siap di Bay B2', '07.02', 'Shuttle siaga 5 menit sebelum KRL tiba. Scan QR saat naik.'],
  ['Menuju kantor', '07.05–07.25', 'Rute ±3 km. WiFi & USB charger di dalam shuttle.'],
  ['Tiba di kantor', '07.25', 'Tepat waktu, tanpa ojek. Tarif tercatat ke tagihan kantor.'],
];
const delayTimes = {
  4: { 1: '06.16–07.06', 2: '07.06', 3: '07.09–07.29', 4: '07.29' },
  12: { 1: '06.16–07.14', 2: '07.14 · pindah WL-09', 3: '07.17–07.37', 4: '07.37' },
};
function renderTL() {
  $('timeline').innerHTML = steps
    .map((s, i) => {
      const st = i < simState ? 'done' : i === simState ? 'now' : 'wait';
      const tm = (delayed && delayTimes[delayed][i]) || s[1];
      return `<div class="it ${st}"><div class="nd">${i < simState ? '✓' : i + 1}</div><div class="bd"><span class="tm">${tm}</span><b>${s[0]}</b><p>${s[2]}</p></div></div>`;
    })
    .join('');
  const pct = [0, 0.25, 0.52, 0.75, 1][Math.min(simState, 4)];
  const path = $('prog');
  const L = path.getTotalLength();
  path.setAttribute('stroke-dasharray', L);
  path.setAttribute('stroke-dashoffset', L * (1 - pct));
  const p = path.getPointAtLength(L * pct);
  $('mover').setAttribute('cx', p.x);
  $('mover').setAttribute('cy', p.y);
  const labels = [
    'Simulasikan: tap-in di Bogor',
    'Simulasikan: KRL tiba di Tanjung Barat',
    'Simulasikan: naik shuttle (scan QR)',
    'Simulasikan: tiba di kantor',
    'Nilai perjalanan',
  ];
  $('simBtn').textContent = labels[Math.min(simState, 4)];
  const seats = CONFIG.shuttle.seats;
  const free = simState >= 2 ? 4 : 5;
  $('seatbar').style.width = Math.round(((seats - free) / seats) * 100) + '%';
  $('seattxt').textContent =
    free + ' dari ' + seats + ' kursi tersedia' + (simState >= 1 ? ' · kursimu sudah diamankan' : '');
}
function simStep() {
  if (simState >= 4) {
    fillSummary();
    go('wl-rate');
    return;
  }
  if (simState === 2) {
    go('wl-qr');
    return;
  }
  simState++;
  renderTL();
  if (simState === 1) {
    toast('Tap-in 06.15 · kursi diamankan · tarif ' + rp(CONFIG.fare.partnerOff));
    addNotif(
      'info',
      'Tap-in tercatat',
      `Bogor 06.15 · kursi di shuttle 07.05 diamankan. Tarif luar jam sibuk ${rp(CONFIG.fare.partnerOff)}, dibayar kantor.`,
      '06.15',
    );
  }
  if (simState === 2) {
    toast('Shuttle WL-07 siap di Bay B2');
    addNotif('bus', 'Shuttle siap di Bay B2', 'WL-07 (B 7204 KAI) siaga sejak 06.57. Scan QR saat naik.', '06.57');
  }
  if (simState === 4) {
    toast('Tiba ' + (delayed ? delayTimes[delayed][4] : '07.25') + '. Terima kasih!');
    addHist();
  }
}
/* KRL delay: <=10 min the shuttle waits; >10 min the seat moves to the next departure */
function simDelay(min) {
  if (delayed) {
    toast('Simulasi keterlambatan sudah aktif');
    return;
  }
  if (simState < 1) {
    simState = 1;
  }
  delayed = min;
  const ico =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  if (min <= CONFIG.shuttle.waitMax) {
    $('kvDep').textContent = '07.09';
    $('kvArr').textContent = '07.29';
    $('tripAlert').innerHTML = `<div class="alert o">${ico}<div><b>KRL terlambat ${min} menit.</b> Shuttle WL-07 menunggu di Bay B2 (batas tunggu 10 menit). Perkiraan tiba kantor 07.29.</div></div>`;
    $('drvKrl').textContent = 'tiba 07.06 · telat 4 mnt';
    addNotif('warn', `KRL terlambat ${min} menit`, 'Shuttle tetap menunggu di Bay B2. Kamu tidak akan ditinggal.', '06.48');
    renderTL();
    return;
  }
  $('busName').textContent = 'Shuttle WL-09 · B 7209 KAI';
  $('kvDep').textContent = '07.17';
  $('kvArr').textContent = '07.37';
  $('tripAlert').innerHTML = `<div class="alert o" onclick="go('wl-late')" style="cursor:pointer">${ico}<div><b>KRL terlambat ${min} menit.</b> Kursimu dipindah ke WL-09 (07.17) dan bukti telat sudah dikirim ke HR. Ketuk untuk detail.</div></div>`;
  $('drvKrl').textContent = 'tiba 07.14 · telat 12 mnt';
  addNotif(
    'warn',
    `KRL terlambat ${min} menit`,
    'Kursimu pindah otomatis ke shuttle WL-09 07.17. Bukti keterlambatan dikirim ke HR.',
    '06.52',
  );
  renderTL();
  go('wl-late');
}
function scanDone() {
  simState = 3;
  renderTL();
  go('wl-trip');
  toast(`QR dipindai · ${rp(CONFIG.fare.partnerOff)} ditagihkan ke kantor`);
}
