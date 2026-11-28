/* Tiba & nilai (Appendix 5 langkah 7) */
const starSVG =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9 7.1 14 2 9.2l6.9-.9z"/></svg>';
function renderStars() {
  $('stars').innerHTML = [1, 2, 3, 4, 5]
    .map(
      (i) =>
        `<button class="${i <= stars ? 'on' : ''}" onclick="stars=${i};renderStars();$('rateErr').style.display='none'" aria-label="${i} bintang">${starSVG}</button>`,
    )
    .join('');
}
$('tags').innerHTML = ['Tepat waktu', 'Sopir ramah', 'Bersih', 'AC dingin', 'WiFi lancar', 'Kursi cukup', 'Terlambat']
  .map((t) => `<button onclick="this.classList.toggle('on')">${t}</button>`)
  .join('');
function fillSummary() {
  const arr = delayed ? delayTimes[delayed][4] : '07.25';
  const early = 45 - parseInt(arr.slice(3), 10); // jam masuk 07.45
  $('arrTxt').textContent = 'Tiba ' + arr + ', ' + early + ' menit sebelum jam masuk 07.45.';
  $('sumTotal').textContent = { 0: 70, 4: 74, 12: 82 }[delayed || 0] + ' mnt';
  $('sumWait').textContent = '3 mnt';
}
function resetTrip() {
  simState = 0;
  delayed = false;
  $('tripAlert').innerHTML = '';
  $('kvDep').textContent = '07.05';
  $('kvArr').textContent = '07.25';
  $('busName').textContent = 'Shuttle WL-07 · B 7204 KAI';
  $('drvKrl').textContent = 'tiba 07.02 · tepat';
  renderTL();
}
function sendRate() {
  if (!stars) {
    $('rateErr').style.display = 'block';
    return;
  }
  resetTrip();
  stars = 0;
  renderStars();
  go('wl');
  toast('Terima kasih! +15 RailPoint. Ulasan masuk evaluasi mingguan operator.');
}
