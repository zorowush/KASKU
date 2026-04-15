/* ============================================================
   KasKu — App Initialization
   ============================================================ */

/** Update topbar date and class name */
function updateTopbar() {
  const d = new Date();
  document.getElementById('topbarDate').innerHTML = `<i class="bi bi-calendar3" style="font-size:12px;"></i>${d.toLocaleDateString(
    'id-ID',
    { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }
  )}`;
  document.getElementById(
    'topbarKelas'
  ).innerHTML = `<i class="bi bi-mortarboard"></i>${db.pengaturan.kelas || 'Atur Kelas'}`;
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('show');
});

// Weekend date warning
document.addEventListener('DOMContentLoaded', () => {
  const tgl = document.getElementById('iuran-tanggal');
  if (tgl)
    tgl.addEventListener('change', function () {
      document.getElementById('weekend-warn').style.display = isWeekend(this.value)
        ? 'inline-flex'
        : 'none';
    });
});

// Initial render
updateTopbar();
renderDashboard();

// Set default dates
setTimeout(() => {
  const ti = document.getElementById('iuran-tanggal');
  const tk = document.getElementById('kl-tanggal');
  if (ti && !ti.value) ti.value = today();
  if (tk && !tk.value) tk.value = today();
}, 100);
