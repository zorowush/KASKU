/* ============================================================
   KasKu — Rekap (Financial Report) Page
   ============================================================ */

function renderRekap() {
  const months = new Set();
  [...db.iuran, ...db.pengeluaran].forEach((t) => {
    if (t.tanggal) months.add(t.tanggal.slice(0, 7));
  });

  const sel = document.getElementById('rekap-bulan');
  const cur = sel.value;
  sel.innerHTML =
    '<option value="">Semua Bulan</option>' +
    [...months]
      .sort()
      .reverse()
      .map((m) => `<option value="${m}"${m === cur ? ' selected' : ''}>${m}</option>`)
      .join('');

  const fB = sel.value;
  const ff = (t) => !fB || t.tanggal.startsWith(fB);
  const iF = db.iuran.filter(ff);
  const kF = db.pengeluaran.filter(ff);
  const tM = iF.reduce((s, i) => s + Number(i.nominal), 0);
  const tK = kF.reduce((s, i) => s + Number(i.nominal), 0);
  const saldo = Number(db.pengaturan.saldo_awal || 0) + tM - tK;

  // Summary cards
  document.getElementById('rekap-summary').innerHTML = `
    <div class="rekap-sum-card" style="background:var(--success-soft);">
      <div class="rs-icon" style="background:#dcfce7;color:#15803d;"><i class="bi bi-arrow-down-circle-fill"></i></div>
      <div><div class="rs-label"><i class="bi bi-cash"></i>Total Pemasukan</div><div class="rs-val" style="color:#15803d;">${fmt(
        tM
      )}</div></div>
    </div>
    <div class="rekap-sum-card" style="background:var(--danger-soft);">
      <div class="rs-icon" style="background:#fee2e2;color:#dc2626;"><i class="bi bi-arrow-up-circle-fill"></i></div>
      <div><div class="rs-label"><i class="bi bi-receipt"></i>Total Pengeluaran</div><div class="rs-val" style="color:#dc2626;">${fmt(
        tK
      )}</div></div>
    </div>
    <div class="rekap-sum-card" style="background:var(--primary-light);">
      <div class="rs-icon" style="background:#e8f5ee;color:var(--primary);"><i class="bi bi-wallet2"></i></div>
      <div><div class="rs-label"><i class="bi bi-piggy-bank"></i>Saldo Bersih</div><div class="rs-val" style="color:var(--primary);">${fmt(
        saldo
      )}</div></div>
    </div>`;

  // Category breakdown
  const katIcon = {
    ATK: 'bi-pencil-fill',
    Konsumsi: 'bi-cup-hot-fill',
    Dekorasi: 'bi-stars',
    Kegiatan: 'bi-calendar-event-fill',
    Sosial: 'bi-heart-fill',
    'Lain-lain': 'bi-three-dots',
  };
  const katMap = {};
  kF.forEach((k) => {
    katMap[k.kategori] = (katMap[k.kategori] || 0) + Number(k.nominal);
  });
  const katHtml = Object.keys(katMap).length
    ? Object.entries(katMap)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => {
          const pct = tK ? Math.round((v / tK) * 100) : 0;
          const ic = katIcon[k] || 'bi-tag-fill';
          return `<div style="margin-bottom:13px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;margin-bottom:5px;">
      <span style="font-weight:500;display:flex;align-items:center;gap:6px;"><i class="bi ${ic}" style="font-size:13px;color:var(--accent);"></i>${k}</span>
      <span style="color:var(--text-muted);">${fmt(v)} <span style="background:#f3f4f6;padding:1px 7px;border-radius:4px;font-size:11px;">${pct}%</span></span>
    </div><div class="progress-bar-s"><div class="progress-fill" style="width:${pct}%;background:var(--accent);"></div></div></div>`;
        })
        .join('')
    : '<div style="color:var(--text-muted);font-size:13px;display:flex;align-items:center;gap:6px;"><i class="bi bi-inbox"></i>Belum ada pengeluaran</div>';
  document.getElementById('rekap-kategori').innerHTML = katHtml;

  // Full transaction ledger
  const all = [
    ...iF.map((i) => ({
      tanggal: i.tanggal,
      ket:
        ((db.anggota.find((a) => a.id === i.anggota_id) || {}).nama || '?') +
        ' — ' +
        (i.keterangan || 'Iuran'),
      jenis: 'masuk',
      nominal: Number(i.nominal),
    })),
    ...kF.map((k) => ({
      tanggal: k.tanggal,
      ket: k.nama + ' (' + k.kategori + ')',
      jenis: 'keluar',
      nominal: Number(k.nominal),
    })),
  ].sort((a, b) => a.tanggal.localeCompare(b.tanggal));

  let running = Number(db.pengaturan.saldo_awal || 0);
  const tbody = document.getElementById('tbl-rekap-all');
  if (!all.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="bi bi-journal-x es-icon"></i><p>Belum ada transaksi tercatat</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = all
    .map((t) => {
      if (t.jenis === 'masuk') running += t.nominal;
      else running -= t.nominal;
      return `<tr>
      <td style="color:var(--text-muted);font-size:12.5px;white-space:nowrap;"><span style="display:flex;align-items:center;gap:4px;"><i class="bi bi-calendar3" style="font-size:11px;"></i>${fmtDate(
        t.tanggal
      )}</span></td>
      <td style="font-size:13px;">${t.ket}</td>
      <td>${
        t.jenis === 'masuk'
          ? '<span class="badge-masuk"><i class="bi bi-arrow-down-short" style="font-size:15px;"></i>Pemasukan</span>'
          : '<span class="badge-keluar"><i class="bi bi-arrow-up-short" style="font-size:15px;"></i>Pengeluaran</span>'
      }</td>
      <td style="color:#15803d;font-weight:600;font-family:'JetBrains Mono',monospace;font-size:12.5px;">${
        t.jenis === 'masuk' ? fmt(t.nominal) : '—'
      }</td>
      <td style="color:#dc2626;font-weight:600;font-family:'JetBrains Mono',monospace;font-size:12.5px;">${
        t.jenis === 'keluar' ? fmt(t.nominal) : '—'
      }</td>
      <td style="font-weight:700;font-family:'JetBrains Mono',monospace;font-size:12.5px;color:var(--primary);">${fmt(
        running
      )}</td>
    </tr>`;
    })
    .join('');
}
