/* ============================================================
   KasKu — Utility / Helper Functions
   ============================================================ */

/** Format number as Rupiah */
function fmt(n) {
  return 'Rp ' + (Number(n) || 0).toLocaleString('id-ID');
}

/** Get today's date as YYYY-MM-DD */
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Format date string to localized display */
function fmtDate(s) {
  if (!s) return '—';
  return new Date(s + 'T00:00:00').toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Check if a date string falls on weekend */
function isWeekend(s) {
  if (!s) return false;
  const d = new Date(s + 'T00:00:00');
  return d.getDay() === 0 || d.getDay() === 6;
}

/** Generate a unique ID */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/** Show a toast notification */
function toast(msg, type = 'success') {
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast-item';
  const icon = type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill';
  const color = type === 'success' ? '#4ade80' : '#f87171';
  el.innerHTML = `<i class="bi bi-${icon}" style="color:${color};font-size:15px;flex-shrink:0;"></i><span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/** Open a modal */
function openModal(id) {
  document.getElementById(id).classList.add('show');
}

/** Close a modal */
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}
