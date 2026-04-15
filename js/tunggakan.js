/* ============================================================
   KasKu — Tunggakan (Arrears) Page
   ============================================================ */

function renderTunggakan() {
  const target = Number(db.pengaturan.iuran_mingguan || 0);
  const tbody = document.getElementById('tbl-tunggakan');
  if (!db.anggota.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="bi bi-people es-icon"></i><p>Belum ada anggota terdaftar</p></div></td></tr>`;
    return;
  }
  let cnt = 0;
  tbody.innerHTML = db.anggota
    .map((a, i) => {
      const bayar = db.iuran
        .filter((x) => x.anggota_id === a.id)
        .reduce((s, x) => s + Number(x.nominal), 0);
      const sisa = Math.max(0, target - bayar);
      if (sisa > 0) cnt++;
      let badge = '';
      if (bayar === 0)
        badge = `<span class="badge-belum"><i class="bi bi-x-circle-fill"></i>Belum Bayar</span>`;
      else if (sisa === 0)
        badge = `<span class="badge-lunas"><i class="bi bi-check-circle-fill"></i>Lunas</span>`;
      else
        badge = `<span class="badge-sebagian"><i class="bi bi-clock-fill"></i>Kurang</span>`;
      return `<tr>
      <td style="color:var(--text-muted);font-size:12px;">${i + 1}</td>
      <td style="font-weight:500;">${a.nama}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text-muted);">${
        a.nim || '—'
      }</td>
      <td>${fmt(target)}</td><td style="color:#15803d;font-weight:500;">${fmt(bayar)}</td>
      <td style="font-weight:700;color:${sisa > 0 ? '#dc2626' : '#15803d'};">${
        sisa > 0
          ? `<span style="display:flex;align-items:center;gap:5px;"><i class="bi bi-exclamation-triangle-fill" style="font-size:12px;"></i>${fmt(sisa)}</span>`
          : `<span style="display:flex;align-items:center;gap:4px;"><i class="bi bi-check2-all"></i>Lunas</span>`
      }</td>
      <td>${badge}</td>
    </tr>`;
    })
    .join('');
  document.getElementById(
    'tunggakan-count'
  ).innerHTML = `<i class="bi bi-exclamation-circle-fill" style="color:#b45309;"></i>${cnt} anggota memiliki tunggakan`;
}
