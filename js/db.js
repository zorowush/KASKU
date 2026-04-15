/* ============================================================
   KasKu — Database (LocalStorage)
   ============================================================ */

const DB_KEY = 'kasku_v1';

function loadDB() {
  const r = localStorage.getItem(DB_KEY);
  if (r) return JSON.parse(r);
  return {
    pengaturan: {
      kelas: '',
      tahun: '',
      bendahara: '',
      iuran_mingguan: 5000,
      saldo_awal: 0,
    },
    anggota: [],
    iuran: [],
    pengeluaran: [],
  };
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

// Global database instance
let db = loadDB();
