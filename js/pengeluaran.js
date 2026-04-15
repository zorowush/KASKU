/* ============================================================
   KasKu — Pengeluaran (Expenses) Page
   ============================================================ */

const katIcon = {
  ATK: 'bi-pencil-fill',
  Konsumsi: 'bi-cup-hot-fill',
  Dekorasi: 'bi-stars',
  Kegiatan: 'bi-calendar-event-fill',
  Sosial: 'bi-heart-fill',
  'Lain-lain': 'bi-three-dots',
};

function renderPengeluaran() {
  if (!document.getElementById('kl-tanggal').value)
    document.getElementById('kl-tanggal').value = today();

  const tbody = document.getElementById('tbl-pengeluaran');
  const sorted = [...db.pengeluaran].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
  if (!sorted.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="bi bi-cart-x es-icon"></i><p>Belum ada data pengeluaran</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = sorted
    .map((it, i) => {
      const ic = katIcon[it.kategori] || 'bi-tag-fill';
      return `<tr>
    <td style="color:var(--text-muted);font-size:12px;">${i + 1}</td>
    <td><span style="display:flex;align-items:center;gap:5px;color:var(--text-muted);font-size:13px;"><i class="bi bi-calendar3" style="font-size:11px;"></i>${fmtDate(
      it.tanggal
    )}</span></td>
    <td style="font-weight:500;">${it.nama}</td>
    <td><span class="kat-badge"><i class="bi ${ic}" style="font-size:11px;"></i>${
        it.kategori
      }</span></td>
    <td style="font-weight:700;color:#dc2626;font-family:'JetBrains Mono',monospace;font-size:13px;">${fmt(
      it.nominal
    )}</td>
    <td style="color:var(--text-muted);font-size:12px;">${it.keterangan || '—'}</td>
    <td><button class="btn-danger-s" onclick="hapusPengeluaran('${
      it.id
    }')"><i class="bi bi-trash3"></i></button></td>
  </tr>`;
    })
    .join('');
}

function tambahPengeluaran() {
  const nama = document.getElementById('kl-nama').value.trim();
  const kategori = document.getElementById('kl-kategori').value;
  const nominal = Number(document.getElementById('kl-nominal').value);
  const tanggal = document.getElementById('kl-tanggal').value;
  const keterangan = document.getElementById('kl-ket').value.trim();

  if (!nama) {
    toast('Nama pengeluaran wajib diisi', 'error');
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

  db.pengeluaran.push({ id: uid(), nama, kategori, nominal, tanggal, keterangan });
  saveDB(db);
  document.getElementById('kl-nama').value = '';
  document.getElementById('kl-nominal').value = '';
  document.getElementById('kl-ket').value = '';
  renderPengeluaran();
  toast('Pengeluaran berhasil dicatat');
}

function hapusPengeluaran(id) {
  if (!confirm('Hapus data pengeluaran ini?')) return;
  db.pengeluaran = db.pengeluaran.filter((i) => i.id !== id);
  saveDB(db);
  renderPengeluaran();
  toast('Data pengeluaran dihapus');
}
