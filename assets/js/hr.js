/* Dashboard HR (Appendix 6): tagihan, daftar karyawan, bukti telat, emisi */
const wk = [
  ['M1', 70, 20],
  ['M2', 68, 20],
  ['M3', 70, 18],
  ['M4', 66, 20],
];
const mx = Math.max(...wk.map((w) => w[1] + w[2]));
$('hrChart').innerHTML = wk
  .map(
    (w) =>
      `<div class="c"><b style="font-size:10px;color:var(--navy-d)">${w[1] + w[2]}</b><div class="stack"><span style="height:${(w[2] / mx) * 100}%;background:var(--orange)"></span><span style="height:${(w[1] / mx) * 100}%;background:var(--navy)"></span></div>${w[0]}</div>`,
  )
  .join('');
const employees = [
  ['Rafki Y.', 'Flex', 44, '98%'],
  ['Dinda P.', 'Flex', 40, '95%'],
  ['Bima S.', 'Reguler', 44, '96%'],
  ['Citra A.', 'Reguler', 42, '100%'],
  ['Fajar N.', 'Reguler', 44, '95%'],
  ['+4 lainnya', 'Reguler', 170, '96%'],
];
$('empTbl').innerHTML =
  '<tr><th>Karyawan</th><th>Pola</th><th>Perjalanan</th><th>Tepat</th></tr>' +
  employees.map((e) => `<tr><td><b>${e[0]}</b></td><td>${e[1]}</td><td>${e[2]}</td><td>${e[3]}</td></tr>`).join('');
const lates = [
  ['26 Nov', 'Rafki Y.', 'KRL Bogor telat 12 mnt', 'tiba 07.37'],
  ['19 Nov', 'Citra A.', 'KRL Bogor telat 15 mnt', 'tiba 07.41'],
  ['11 Nov', 'Bima S.', 'Gangguan sinyal Manggarai', 'tiba 07.48'],
];
$('lateList').innerHTML = lates
  .map(
    (l) =>
      `<div class="trip"><div class="t"><b style="font-size:12px">${l[0]}</b><small>Bukti</small></div><div class="mid"><b>${l[1]}</b>${l[2]} · ${l[3]}</div><div class="pr"><span class="chip g">Otomatis</span></div></div>`,
  )
  .join('');
