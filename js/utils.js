/**
 * CocoaForge - Utilities
 */
const EcoUtils = {
  formatNumber(value, decimals = 0) {
    if (value === null || value === undefined || isNaN(value)) return '—';
    return Number(value).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  },
  formatCompact(value) {
    if (value == null) return '—';
    const abs = Math.abs(value);
    if (abs >= 1e6) return (value / 1e6).toFixed(1) + 'M';
    if (abs >= 1e3) return (value / 1e3).toFixed(1) + 'K';
    return String(value);
  },
  formatPercent(value, decimals = 1) {
    if (value == null) return '—';
    return Number(value).toFixed(decimals) + '%';
  },
  formatDate(dateStr) {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  },
  timeAgo(dateStr) {
    const sec = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (sec < 60) return 'just now';
    if (sec < 3600) return Math.floor(sec / 60) + 'm ago';
    if (sec < 86400) return Math.floor(sec / 3600) + 'h ago';
    if (sec < 604800) return Math.floor(sec / 86400) + 'd ago';
    return this.formatDate(dateStr);
  },
  toast(message, type = 'info', duration = 4000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const colors = {
      success: 'bg-emerald-600',
      error: 'bg-red-600',
      warning: 'bg-amber-500',
      info: 'bg-slate-800'
    };
    const icons = {
      success: 'check-circle',
      error: 'x-circle',
      warning: 'alert-triangle',
      info: 'info'
    };
    const el = document.createElement('div');
    el.className = `toast flex items-center gap-3 px-4 py-3 rounded-xl text-white ${colors[type] || colors.info} min-w-[280px] max-w-sm`;
    el.setAttribute('role', 'alert');
    el.innerHTML = `
      <i data-lucide="${icons[type] || 'info'}" class="w-5 h-5 shrink-0"></i>
      <span class="text-sm font-medium flex-1">${message}</span>
      <button type="button" class="p-1 hover:bg-white/20 rounded shrink-0" aria-label="Close">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>`;
    container.appendChild(el);
    if (window.lucide) lucide.createIcons({ nodes: [el] });
    const close = () => {
      el.classList.add('toast-out');
      setTimeout(() => el.remove(), 280);
    };
    el.querySelector('button')?.addEventListener('click', close);
    setTimeout(close, duration);
  },
  storage: {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem('cocoaforge_' + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('cocoaforge_' + key, JSON.stringify(value)); } catch (e) {}
    },
    remove(key) { localStorage.removeItem('cocoaforge_' + key); }
  },
  uid(prefix = 'id') { return prefix + '_' + Math.random().toString(36).slice(2, 10); },
  clamp(n, min, max) { return Math.min(Math.max(n, min), max); },
  download(filename, content, type = 'application/json') {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  },
  toCSV(rows) {
    if (!rows || !rows.length) return '';
    const keys = Object.keys(rows[0]);
    const lines = [keys.join(',')];
    rows.forEach(r => {
      lines.push(keys.map(k => {
        const v = r[k] == null ? '' : String(r[k]);
        return v.includes(',') || v.includes('"') ? `"${v.replace(/"/g, '""')}"` : v;
      }).join(','));
    });
    return lines.join('\n');
  }
};
window.EcoUtils = EcoUtils;
