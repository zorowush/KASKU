/* ============================================================
   KasKu — Iuran (Income / Dues) Page
   ============================================================ */

function updateIuranSelect() {
  const sel = document.getElementById('iuran-anggota');
  if (!sel) return;
  sel.innerHTML =
    '<option value="">— Pilih Anggota —</option>' +
    db.anggota.map((a) => `<option value="${a.id}">${a.nama}</option>`).join('');
}

function renderIuran() {
  updateIuranSelect();
  if (!document.getElementById('iuran-tanggal').value)
    document.getElementById('iuran-tanggal').value = today();

  const tbody = document.getElementById('tbl-iuran');
  const sorted = [...db.iuran].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  if (!sorted.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="bi bi-cash-coin es-icon"></i><p>Belum ada data iuran masuk</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = sorted
    .map((it, i) => {
      const nama = (db.anggota.find((a) => a.id === it.anggota_id) || {}).nama || '—';
      return `<tr>
      <td style="color:var(--text-muted);font-size:12px;">${i + 1}</td>
      <td><span style="display:flex;align-items:center;gap:5px;color:var(--text-muted);font-size:13px;"><i class="bi bi-calendar3" style="font-size:11px;"></i>${fmtDate(
        it.tanggal
      )}</span></td>
      <td><div style="display:flex;align-items:center;gap:7px;"><div class="avatar-circle" style="width:24px;height:24px;font-size:11px;">${nama.charAt(
        0
      )}</div><span style="font-weight:500;">${nama}</span></div></td>
      <td><span style="background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:5px;font-size:12px;display:inline-flex;align-items:center;gap:3px;"><i class="bi bi-calendar-week" style="font-size:11px;"></i>${
        it.periode || '—'
      }</span></td>
      <td style="font-weight:700;color:#15803d;font-family:'JetBrains Mono',monospace;font-size:13px;">${fmt(
        it.nominal
      )}</td>
      <td style="color:var(--text-muted);font-size:12px;">${it.keterangan || '—'}</td>
      <td><button class="btn-danger-s" onclick="hapusIuran('${
        it.id
      }')"><i class="bi bi-trash3"></i></button></td>
    </tr>`;
    })
    .join('');
}

function tambahIuran() {
  const anggota_id = document.getElementById('iuran-anggota').value;
  const nominal = Number(document.getElementById('iuran-nominal').value);
  const tanggal = document.getElementById('iuran-tanggal').value;
  const periode = document.getElementById('iuran-periode').value.trim();
  const keterangan = document.getElementById('iuran-ket').value.trim();

  if (!anggota_id) {
    toast('Pilih anggota terlebih dahulu', 'error');
    return;
  }
  if (!nominal || nominal <= 0) {
    toast('Nominal harus diisi', 'error');
    return;
  }
  if (!tanggal) {
    toast('Tanggal wajib diisi', 'error');
    return;
  }
  if (isWeekend(tanggal) && !confirm('Tanggal ini adalah hari Sabtu/Minggu. Tetap simpan?')) return;

  db.iuran.push({ id: uid(), anggota_id, nominal, tanggal, periode, keterangan });
  saveDB(db);
  document.getElementById('iuran-nominal').value = '';
  document.getElementById('iuran-ket').value = '';
  renderIuran();
  toast('Iuran berhasil dicatat');
}

function hapusIuran(id) {
  if (!confirm('Hapus data iuran ini?')) return;
  db.iuran = db.iuran.filter((i) => i.id !== id);
  saveDB(db);
  renderIuran();
  toast('Data iuran dihapus');
}
