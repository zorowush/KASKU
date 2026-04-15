/* ============================================================
   KasKu — Anggota (Members) Page
   ============================================================ */

function renderAnggota() {
  const tbody = document.getElementById('tbl-anggota');
  if (!db.anggota.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="bi bi-person-x es-icon"></i><p>Belum ada anggota. Klik "Tambah Anggota" untuk memulai.</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = db.anggota
    .map((a, i) => {
      const bayar = db.iuran
        .filter((x) => x.anggota_id === a.id)
        .reduce((s, x) => s + Number(x.nominal), 0);
      const target = Number(db.pengaturan.iuran_mingguan || 0);
      let badge = '';
      if (bayar === 0)
        badge = `<span class="badge-belum"><i class="bi bi-x-circle-fill"></i>Belum Bayar</span>`;
      else if (bayar >= target)
        badge = `<span class="badge-lunas"><i class="bi bi-check-circle-fill"></i>Lunas</span>`;
      else
        badge = `<span class="badge-sebagian"><i class="bi bi-clock-fill"></i>Sebagian</span>`;
      return `<tr>
      <td style="color:var(--text-muted);font-size:12px;">${i + 1}</td>
      <td><div style="display:flex;align-items:center;gap:8px;"><div class="avatar-circle">${a.nama
        .charAt(0)
        .toUpperCase()}</div><span style="font-weight:500;">${a.nama}</span></div></td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text-muted);">${
        a.nim || '—'
      }</td>
      <td>${badge}</td>
      <td style="font-weight:600;color:var(--primary);">${fmt(bayar)}</td>
      <td><button class="btn-danger-s" onclick="hapusAnggota('${
        a.id
      }')"><i class="bi bi-trash3"></i></button></td>
    </tr>`;
    })
    .join('');
}

function tambahAnggota() {
  const nama = document.getElementById('m-nama').value.trim();
  const nim = document.getElementById('m-nim').value.trim();
  if (!nama) {
    toast('Nama wajib diisi', 'error');
    return;
  }
  db.anggota.push({ id: uid(), nama, nim });
  saveDB(db);
  document.getElementById('m-nama').value = '';
  document.getElementById('m-nim').value = '';
  closeModal('modal-tambah-anggota');
  renderAnggota();
  updateIuranSelect();
  toast(`${nama} berhasil ditambahkan`);
}

function hapusAnggota(id) {
  if (!confirm('Hapus anggota ini? Data iurannya juga akan terhapus.')) return;
  db.anggota = db.anggota.filter((a) => a.id !== id);
  db.iuran = db.iuran.filter((i) => i.anggota_id !== id);
  saveDB(db);
  renderAnggota();
  updateIuranSelect();
  toast('Anggota berhasil dihapus');
}
