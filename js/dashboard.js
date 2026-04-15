/* ============================================================
   KasKu — Dashboard Page
   ============================================================ */

function renderDashboard() {
  const totalMasuk = db.iuran.reduce((s, i) => s + Number(i.nominal), 0);
  const totalKeluar = db.pengeluaran.reduce((s, i) => s + Number(i.nominal), 0);
  const saldo = Number(db.pengaturan.saldo_awal || 0) + totalMasuk - totalKeluar;
  const lunas = db.anggota.filter((a) => {
    const bayar = db.iuran
      .filter((i) => i.anggota_id === a.id)
      .reduce((s, i) => s + Number(i.nominal), 0);
    return bayar >= Number(db.pengaturan.iuran_mingguan || 0);
  }).length;

  document.getElementById('s-saldo').textContent = fmt(saldo);
  document.getElementById('s-masuk').textContent = fmt(totalMasuk);
  document.getElementById('s-keluar').textContent = fmt(totalKeluar);
  document.getElementById('s-lunas').textContent = `${lunas}/${db.anggota.length}`;

  // Anggota payment status list
  const cont = document.getElementById('dash-anggota-list');
  if (!db.anggota.length) {
    cont.innerHTML =
      '<div class="empty-state"><i class="bi bi-people es-icon"></i><p>Belum ada anggota terdaftar</p></div>';
    return;
  }
  cont.innerHTML = db.anggota
    .slice(0, 8)
    .map((a) => {
      const bayar = db.iuran
        .filter((i) => i.anggota_id === a.id)
        .reduce((s, i) => s + Number(i.nominal), 0);
      const target = Number(db.pengaturan.iuran_mingguan || 0);
      const pct = target ? Math.min(100, Math.round((bayar / target) * 100)) : 0;
      const color = pct >= 100 ? 'var(--primary)' : pct > 0 ? 'var(--accent)' : '#dc2626';
      return `<div style="margin-bottom:13px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
      <span style="font-size:13px;font-weight:500;display:flex;align-items:center;gap:7px;">
        <span style="width:24px;height:24px;border-radius:50%;background:var(--primary-light);color:var(--primary);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;">${a.nama
        .charAt(0)
        .toUpperCase()}</span>${a.nama}
      </span>
      <span style="font-size:12px;color:var(--text-muted);">${fmt(bayar)}</span>
    </div><div class="progress-bar-s"><div class="progress-fill" style="width:${pct}%;background:${color};"></div></div></div>`;
    })
    .join('');

  // Recent transactions
  const all = [
    ...db.iuran.map((i) => ({
      ...i,
      jenis: 'masuk',
      nama: (db.anggota.find((a) => a.id === i.anggota_id) || {}).nama || '?',
    })),
    ...db.pengeluaran.map((i) => ({ ...i, jenis: 'keluar' })),
  ]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .slice(0, 6);

  const tc = document.getElementById('dash-transaksi-list');
  if (!all.length) {
    tc.innerHTML =
      '<div class="empty-state"><i class="bi bi-inbox es-icon"></i><p>Belum ada transaksi</p></div>';
    return;
  }
  tc.innerHTML = all
    .map(
      (t) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);">
    <div style="display:flex;align-items:center;gap:9px;">
      <div style="width:30px;height:30px;border-radius:8px;background:${
        t.jenis === 'masuk' ? '#dcfce7' : '#fee2e2'
      };display:flex;align-items:center;justify-content:center;">
        <i class="bi bi-${t.jenis === 'masuk' ? 'arrow-down-short' : 'arrow-up-short'}" style="color:${
        t.jenis === 'masuk' ? '#15803d' : '#dc2626'
      };font-size:20px;line-height:1;"></i>
      </div>
      <div>
        <div style="font-size:13px;font-weight:500;">${
          t.jenis === 'masuk' ? t.nama : t.nama || t.keterangan || '—'
        }</div>
        <div style="font-size:11px;color:var(--text-muted);display:flex;align-items:center;gap:3px;"><i class="bi bi-calendar3" style="font-size:10px;"></i>${fmtDate(
        t.tanggal
      )}</div>
      </div>
    </div>
    <div style="font-weight:700;font-size:13px;color:${
      t.jenis === 'masuk' ? '#15803d' : '#dc2626'
    };">${t.jenis === 'masuk' ? '+' : '−'}${fmt(t.nominal)}</div>
  </div>`
    )
    .join('');
}
