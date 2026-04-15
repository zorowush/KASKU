/* ============================================================
   KasKu — Pengaturan (Settings) Page
   ============================================================ */

function renderPengaturan() {
  const p = db.pengaturan;
  document.getElementById('set-kelas').value = p.kelas || '';
  document.getElementById('set-tahun').value = p.tahun || '';
  document.getElementById('set-bendahara').value = p.bendahara || '';
  document.getElementById('set-iuran').value = p.iuran_mingguan || 5000;
  document.getElementById('set-saldo-awal').value = p.saldo_awal || 0;
}

function simpanPengaturan() {
  db.pengaturan = {
    kelas: document.getElementById('set-kelas').value,
    tahun: document.getElementById('set-tahun').value,
    bendahara: document.getElementById('set-bendahara').value,
    iuran_mingguan: Number(document.getElementById('set-iuran').value) || 0,
    saldo_awal: Number(document.getElementById('set-saldo-awal').value) || 0,
  };
  saveDB(db);
  updateTopbar();
  toast('Pengaturan berhasil disimpan');
}

function resetData() {
  if (!confirm('PERHATIAN: Semua data akan dihapus permanen. Lanjutkan?')) return;
  localStorage.removeItem(DB_KEY);
  db = loadDB();
  toast('Semua data telah direset');
  renderPage('pengaturan');
}
