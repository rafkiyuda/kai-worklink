/* bind config values into the page */
function bindConfig() {
  const c = CONFIG,
    b = billing(),
    h = hrBilling();
  const v = {
    pPeak: rp(c.fare.partnerPeak),
    pOff: rp(c.fare.partnerOff),
    uPeak: rp(c.fare.publicPeak),
    uOff: rp(c.fare.publicOff),
    fee: rp(c.partnershipFee),
    trips: b.trips,
    tripsOff: c.month.tripsOff,
    tripsPeak: c.month.tripsPeak,
    billOff: rp(b.off),
    billPeak: rp(b.peak),
    billKrl: rp(b.krl),
    billCompany: rp(b.company),
    krlNote: c.krl.billedToCompany
      ? 'Tiket KRL ikut ditagih ke kantor.'
      : 'KRL tetap tarif resmi, bayar seperti biasa.',
    hrTotal: rp(h.total),
    hrPeak: rp(h.peak),
    hrOff: rp(h.off),
    hrPeakEmp: c.hr.peakEmployees,
    hrOffEmp: c.hr.offEmployees,
    hrDays: c.hr.workDays,
    hrEmployees: h.employees,
    hrPerPeak: rp(2 * c.hr.workDays * c.fare.partnerPeak),
  };
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const k = el.dataset.bind;
    if (k in v) el.textContent = v[k];
  });
  const krlRow = $('krlRow');
  if (krlRow) krlRow.style.display = c.krl.billedToCompany ? 'flex' : 'none';
}

/* clock, greeting, peak status (tarif dari jam tap-in) */
function tick() {
  const d = new Date();
  const h = d.getHours(),
    m = d.getMinutes();
  $('clock').textContent = String(h).padStart(2, '0') + '.' + String(m).padStart(2, '0');
  $('greet').textContent =
    h < 11 ? 'Selamat pagi,' : h < 15 ? 'Selamat siang,' : h < 19 ? 'Selamat sore,' : 'Selamat malam,';
  const mins = h * 60 + m;
  const peak = CONFIG.peak.some(([a, b]) => mins >= a && mins < b);
  const open = mins >= 360 && mins < 1260;
  $('peakStatus').textContent = !open ? 'Shuttle tidak beroperasi' : peak ? 'Jam sibuk' : 'Di luar jam sibuk';
  $('peakBadge').textContent = peak ? 'JAM SIBUK ' + rp(CONFIG.fare.partnerPeak) : 'LUAR SIBUK ' + rp(CONFIG.fare.partnerOff);
  $('peakBadge').className = peak ? 'badge-reg' : 'badge-flex';
  $('peakHint').textContent = !open
    ? 'Shuttle beroperasi ' + CONFIG.serviceHours.start + '–' + CONFIG.serviceHours.end + '. Tap-in sebelum 06.30 untuk tarif luar jam sibuk.'
    : peak
      ? 'Jam sibuk berlangsung · tap-in setelah ' + (mins < 510 ? '08.30' : '18.30') + ' untuk tarif ' + rp(CONFIG.fare.partnerOff)
      : mins < 390
        ? 'Tap-in sebelum 06.30 untuk tarif luar jam sibuk · sisa ' + (390 - mins) + ' menit'
        : 'Tarif luar jam sibuk berlaku untuk tap-in sekarang';
}
tick();
setInterval(tick, 30000);
bindConfig();
renderRoles();
renderTL();
renderNotif();
renderHist();
renderStars();
renderPick();
renderManifest();
renderOps();
drawQR('qr', 3);

/* Hash URLs open a screen directly, e.g. #wl, #hr, #drv, #ops.
   Demo states: #wl-onb2, #wl-onb3, #wl-trip-live, #wl-trip-delay, #wl-late, #wl-rate */
const _h = location.hash.slice(1);
if (_h) {
  document.body.insertAdjacentHTML('beforeend', '<style>.screen.on{animation:none}</style>');
  activated = true;
  const roleOf = { hr: 'hr', drv: 'drv', ops: 'ops' };
  if (roleOf[_h]) {
    wlMode = roleOf[_h];
    renderRoles();
  }
  const demo = {
    'wl-onb2': () => {
      go('wl-onb');
      onbGo(2);
    },
    'wl-onb3': () => {
      go('wl-onb');
      onbGo(3);
    },
    'wl-trip-live': () => {
      go('wl-trip');
      simStep();
      simStep();
    },
    'wl-trip-delay': () => {
      go('wl-trip');
      simStep();
      simDelay(4);
    },
    'wl-late': () => simDelay(12),
    'wl-rate': () => {
      fillSummary();
      go('wl-rate');
    },
  };
  if (demo[_h]) demo[_h]();
  else go(_h);
  document.getElementById('toast').classList.remove('on');
} else {
  tourStart(); // tanpa hash: langsung buka tutorial
}
