/* ============================================================
   KasKu — Export Excel
   ============================================================ */

function exportExcel() {
  if (!db.anggota.length && !db.iuran.length && !db.pengeluaran.length) {
    toast('Tidak ada data untuk diekspor', 'error');
    return;
  }
  const wb = XLSX.utils.book_new();
  const p = db.pengaturan;

  const totalM = db.iuran.reduce((s, i) => s + Number(i.nominal), 0);
  const totalK = db.pengeluaran.reduce((s, i) => s + Number(i.nominal), 0);
  const saldo = Number(p.saldo_awal || 0) + totalM - totalK;

  // Sheet 1 — Ringkasan
  const ws1 = XLSX.utils.aoa_to_sheet([
    ['LAPORAN KAS KELAS'],
    ['Kelas', p.kelas || '—', '', 'Tanggal Cetak', new Date().toLocaleDateString('id-ID')],
    ['Tahun Akademik', p.tahun || '—', '', 'Bendahara', p.bendahara || '—'],
    [],
    ['Saldo Awal', p.saldo_awal || 0],
    ['Total Pemasukan', totalM],
    ['Total Pengeluaran', totalK],
    ['Saldo Akhir', saldo],
  ]);
  ws1['!cols'] = [{ wch: 22 }, { wch: 18 }, { wch: 5 }, { wch: 18 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, ws1, 'Ringkasan');

  // Sheet 2 — Iuran Masuk
  const iRows = [['No', 'Tanggal', 'Nama Anggota', 'NIM', 'Periode', 'Nominal', 'Keterangan']];
  db.iuran
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .forEach((it, i) => {
      const a = db.anggota.find((x) => x.id === it.anggota_id) || {};
      iRows.push([
        i + 1,
        it.tanggal,
        a.nama || '—',
        a.nim || '—',
        it.periode || '—',
        Number(it.nominal),
        it.keterangan || '—',
      ]);
    });
  iRows.push(['', '', '', '', 'TOTAL', totalM, '']);
  const ws2 = XLSX.utils.aoa_to_sheet(iRows);
  ws2['!cols'] = [
    { wch: 5 },
    { wch: 14 },
    { wch: 22 },
    { wch: 14 },
    { wch: 12 },
    { wch: 16 },
    { wch: 25 },
  ];
  XLSX.utils.book_append_sheet(wb, ws2, 'Iuran Masuk');

  // Sheet 3 — Pengeluaran
  const kRows = [['No', 'Tanggal', 'Nama Pengeluaran', 'Kategori', 'Nominal', 'Keterangan']];
  db.pengeluaran
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
    .forEach((it, i) => {
      kRows.push([
        i + 1,
        it.tanggal,
        it.nama,
        it.kategori,
        Number(it.nominal),
        it.keterangan || '—',
      ]);
    });
  kRows.push(['', '', '', 'TOTAL', totalK, '']);
  const ws3 = XLSX.utils.aoa_to_sheet(kRows);
  ws3['!cols'] = [
    { wch: 5 },
    { wch: 14 },
    { wch: 25 },
    { wch: 14 },
    { wch: 16 },
    { wch: 25 },
  ];
  XLSX.utils.book_append_sheet(wb, ws3, 'Pengeluaran');

  // Sheet 4 — Status Anggota
  const target = Number(p.iuran_mingguan || 0);
  const aRows = [['No', 'Nama', 'NIM', 'Target Bayar', 'Sudah Bayar', 'Sisa', 'Status']];
  db.anggota.forEach((a, i) => {
    const bayar = db.iuran
      .filter((x) => x.anggota_id === a.id)
      .reduce((s, x) => s + Number(x.nominal), 0);
    const sisa = Math.max(0, target - bayar);
    aRows.push([
      i + 1,
      a.nama,
      a.nim,
      target,
      bayar,
      sisa,
      sisa === 0 ? 'Lunas' : bayar === 0 ? 'Belum Bayar' : 'Kurang',
    ]);
  });
  const ws4 = XLSX.utils.aoa_to_sheet(aRows);
  ws4['!cols'] = [
    { wch: 5 },
    { wch: 22 },
    { wch: 14 },
    { wch: 16 },
    { wch: 16 },
    { wch: 14 },
    { wch: 14 },
  ];
  XLSX.utils.book_append_sheet(wb, ws4, 'Status Anggota');

  // Sheet 5 — Buku Kas
  const bRows = [['Tanggal', 'Keterangan', 'Pemasukan', 'Pengeluaran', 'Saldo']];
  let running = Number(p.saldo_awal || 0);
  const allTx = [
    ...db.iuran.map((i) => ({
      tanggal: i.tanggal,
      ket: (db.anggota.find((a) => a.id === i.anggota_id) || {}).nama + ' - ' + (i.keterangan || 'Iuran'),
      masuk: Number(i.nominal),
      keluar: 0,
    })),
    ...db.pengeluaran.map((k) => ({
      tanggal: k.tanggal,
      ket: k.nama + ' (' + k.kategori + ')',
      masuk: 0,
      keluar: Number(k.nominal),
    })),
  ].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
  allTx.forEach((t) => {
    running += t.masuk - t.keluar;
    bRows.push([t.tanggal, t.ket, t.masuk || '', t.keluar || '', running]);
  });
  const ws5 = XLSX.utils.aoa_to_sheet(bRows);
  ws5['!cols'] = [{ wch: 14 }, { wch: 35 }, { wch: 18 }, { wch: 18 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, ws5, 'Buku Kas');

  const fname = `LaporanKas_${p.kelas || 'Kelas'}_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, fname);
  toast(`${fname} berhasil diunduh`);
}
