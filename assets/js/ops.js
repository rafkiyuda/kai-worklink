/* Pusat kendali KAI (Appendix 6 & 8): peringatan otomatis yang memicu SOP gangguan */
const opsAlerts = [
  ['warn', 'KRL Bogor telat 12 menit', 'Tanjung Barat · 3 kursi dipindah ke WL-09 07.17, bukti telat dikirim ke 2 HR.', '06.52'],
  ['bus', 'Kursi penuh 2 keberangkatan berturut-turut', 'Pasar Minggu · unit cadangan WL-P6 masuk, headway jadi 5 menit.', '07.10'],
  ['info', 'Shuttle WL-C3 telat 6 menit dari bay', 'Cawang · cek GPS & hubungi sopir. Masuk catatan SLA mitra.', '07.18'],
];
function renderOps() {
  $('opsAlerts').innerHTML = opsAlerts
    .map((n) => {
      const c = nIco[n[0]];
      return `<div class="notif" style="padding:10px 0"><div class="ni" style="background:${c[0]}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c[1]}" stroke-width="2" stroke-linecap="round">${c[2]}</svg></div><div class="nb"><b>${n[1]}</b>${n[2]}</div><div class="nt">${n[3]}</div></div>`;
    })
    .join('');
}
