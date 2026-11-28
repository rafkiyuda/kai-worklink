/* Pilih keberangkatan (Appendix 5 langkah 3): headway 10 menit di jam sibuk, 12 kursi */
const departures = {
  go: [
    ['06.05', 'KRL tiba 06.52', '06.55', 9, false],
    ['06.15', 'KRL tiba 07.02', '07.05', 5, false],
    ['06.27', 'KRL tiba 07.14', '07.15', 3, false],
    ['06.40', 'KRL tiba 07.27', '07.25', 1, true],
    ['06.52', 'KRL tiba 07.39', '07.35', 0, true],
  ],
  back: [
    ['16.35', 'Shuttle dari kantor', 'tiba stasiun 16.50', 6, true],
    ['17.05', 'Shuttle dari kantor', 'tiba stasiun 17.20', 4, true],
    ['17.35', 'Shuttle dari kantor', 'tiba stasiun 17.50', 2, true],
    ['18.45', 'Shuttle dari kantor', 'tiba stasiun 19.00', 10, false],
    ['19.30', 'Shuttle dari kantor', 'tiba stasiun 19.45', 11, false],
  ],
};
let pickDirKey = 'go',
  pickSel = { go: 1, back: 1 };
function renderPick() {
  const seats = CONFIG.shuttle.seats;
  $('pickList').innerHTML = departures[pickDirKey]
    .map((d, i) => {
      const full = d[3] === 0;
      const fare = d[4] ? CONFIG.fare.partnerPeak : CONFIG.fare.partnerOff;
      const sel = i === pickSel[pickDirKey];
      return `<div class="trip pick ${sel ? 'sel' : ''} ${full ? 'full' : ''}" onclick="${full ? "toast('Penuh. Unit cadangan disiagakan, coba jam berikutnya.')" : `pickSel['${pickDirKey}']=${i};renderPick()`}">
        <div class="t"><b>${d[0]}</b><small>${pickDirKey === 'go' ? 'Tap-in' : 'Berangkat'}</small></div>
        <div class="mid"><b>${d[1]}</b>${pickDirKey === 'go' ? 'Shuttle ' + d[2] : d[2]} · ${full ? '<span style="color:var(--red)">penuh</span>' : d[3] + '/' + seats + ' kursi tersisa'}</div>
        <div class="pr"><span class="${d[4] ? 'badge-reg' : 'badge-flex'}">${d[4] ? 'JAM SIBUK' : 'LUAR SIBUK'}</span><b>${rp(fare)}</b></div>
      </div>`;
    })
    .join('');
  const d = departures[pickDirKey][pickSel[pickDirKey]];
  $('pickBtn').textContent = 'Simpan jadwal ' + (pickDirKey === 'go' ? 'berangkat ' : 'pulang ') + d[0];
}
function pickDir(btn, k) {
  pickDirKey = k;
  btn.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
  renderPick();
}
function confirmPick() {
  const d = departures[pickDirKey][pickSel[pickDirKey]];
  toast('Jadwal ' + d[0] + ' disimpan. Kursi diamankan saat kamu tap-in.');
  go('wl');
}
