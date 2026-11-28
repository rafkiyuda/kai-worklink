/* Aplikasi sopir (Appendix 6): manifest real-time, batas tunggu KRL, pindai QR */
const manifest = [
  ['Rafki Y.', 'PT Maju Sejahtera', 'krl'],
  ['Dinda P.', 'PT Maju Sejahtera', 'krl'],
  ['Bima S.', 'PT Maju Sejahtera', 'scan'],
  ['Karyawan mitra', 'PT Sinar Logistik', 'krl'],
  ['Karyawan mitra', 'PT Sinar Logistik', 'krl'],
  ['Karyawan mitra', 'PT Delta Data', 'scan'],
  ['Penumpang umum', 'bayar sendiri', 'krl'],
];
const mfLbl = {
  krl: ['Di KRL · tiba 07.02', 'chip n'],
  scan: ['Sudah naik', 'chip g'],
};
function renderManifest() {
  const seats = CONFIG.shuttle.seats;
  $('manifest').innerHTML = manifest
    .map(
      (m) =>
        `<div class="mf"><div><b>${m[0]}</b><small>${m[1]}</small></div><span class="${mfLbl[m[2]][1]}">${mfLbl[m[2]][0]}</span></div>`,
    )
    .join('');
  const up = manifest.filter((m) => m[2] === 'scan').length;
  $('mfCount').textContent = up + ' naik · ' + manifest.length + '/' + seats + ' kursi terisi';
}
function drvScan() {
  const next = manifest.find((m) => m[2] === 'krl');
  if (!next) {
    toast('Semua penumpang di manifest sudah naik');
    return;
  }
  next[2] = 'scan';
  renderManifest();
  toast('QR ' + next[0] + ' valid · tarif dicatat ke tagihan');
}
function drvGo() {
  const waiting = manifest.filter((m) => m[2] === 'krl').length;
  toast(
    waiting
      ? waiting + ' penumpang masih di KRL. Tunggu sampai 07.12, setelah itu kursi dipindah otomatis.'
      : 'Berangkat 07.05 · ETA kantor 07.25',
  );
}
