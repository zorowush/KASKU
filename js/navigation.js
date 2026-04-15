/* ============================================================
   KasKu — Navigation / Page Routing
   ============================================================ */

const pageMeta = {
  dashboard: ['Dashboard', 'Ringkasan kas kelas hari ini', 'bi-speedometer2'],
  anggota: ['Anggota Kelas', 'Kelola daftar anggota kelas', 'bi-person-lines-fill'],
  iuran: ['Iuran Masuk', 'Catat pembayaran iuran masuk', 'bi-cash-stack'],
  pengeluaran: ['Pengeluaran', 'Catat penggunaan kas kelas', 'bi-cart3'],
  tunggakan: ['Status Tunggakan', 'Pantau siapa yang belum melunasi iuran', 'bi-hourglass-split'],
  rekap: ['Rekap Keuangan', 'Laporan keuangan lengkap', 'bi-graph-up-arrow'],
  pengaturan: ['Pengaturan', 'Konfigurasi sistem kas kelas', 'bi-sliders2'],
};

function showPage(name, btn) {
  document.querySelectorAll('.page-section').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.nav-link-s').forEach((el) => el.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  if (btn) btn.classList.add('active');

  const [title, sub, icon] = pageMeta[name] || ['', '', 'bi-circle'];
  document.getElementById('pageTitle').textContent = title;
  document.getElementById('pageSubtitle').textContent = sub;
  document.getElementById('topbarIcon').innerHTML = `<i class="bi ${icon}"></i>`;

  renderPage(name);
}

function renderPage(name) {
  if (name === 'dashboard') renderDashboard();
  if (name === 'anggota') renderAnggota();
  if (name === 'iuran') renderIuran();
  if (name === 'pengeluaran') renderPengeluaran();
  if (name === 'tunggakan') renderTunggakan();
  if (name === 'rekap') renderRekap();
  if (name === 'pengaturan') renderPengaturan();
}
