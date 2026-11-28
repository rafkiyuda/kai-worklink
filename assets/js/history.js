/* history */
const hist = [
  ['Jum, 27 Nov', '06.15 · tiba 07.25', 'LUAR', 'Tepat waktu'],
  ['Kam, 26 Nov', '06.15 · tiba 07.37', 'LUAR', 'KRL telat · bukti ke HR'],
  ['Rab, 25 Nov', '06.40 · tiba 07.50', 'SIBUK', 'Tepat waktu'],
  ['Sel, 24 Nov', '06.15 · tiba 07.24', 'LUAR', 'Tepat waktu'],
];
function renderHist() {
  $('histList').innerHTML = hist
    .map((h) => {
      const peak = h[2] === 'SIBUK';
      return `<div class="trip"><div class="t"><b style="font-size:12px">${h[0].split(', ')[1]}</b><small>${h[0].split(', ')[0]}</small></div><div class="mid"><b>Bogor → kantor</b>${h[1]} · ${h[3]}</div><div class="pr"><span class="${peak ? 'badge-reg' : 'badge-flex'}">${peak ? 'JAM SIBUK' : 'LUAR SIBUK'}</span><b>${rp(peak ? CONFIG.fare.partnerPeak : CONFIG.fare.partnerOff)}</b></div></div>`;
    })
    .join('');
}
function addHist() {
  const late = delayed && delayed > CONFIG.shuttle.waitMax;
  hist.unshift([
    'Sab, 28 Nov',
    '06.15 · tiba ' + (delayed ? delayTimes[delayed][4] : '07.25'),
    'LUAR',
    late ? 'KRL telat · bukti ke HR' : 'Tepat waktu',
  ]);
  renderHist();
}
