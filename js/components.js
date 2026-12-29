/**
 * CocoaForge UI Components
 */
const EcoComponents = {
  metricCard({ title, value, unit = '', change = null, icon = 'activity', accent = 'cocoa' }) {
    const changeHtml = change != null
      ? `<span class="inline-flex items-center gap-0.5 text-xs font-medium ${change >= 0 ? 'text-emerald-600' : 'text-red-600'}">
          <i data-lucide="${change >= 0 ? 'trending-up' : 'trending-down'}" class="w-3.5 h-3.5"></i>
          ${Math.abs(change).toFixed(1)}%
        </span>` : '';
    return `
      <div class="metric-card bg-white rounded-2xl border border-amber-100 p-5 shadow-sm">
        <div class="flex items-start justify-between mb-3">
          <div class="w-10 h-10 rounded-xl bg-${accent}-50 flex items-center justify-center text-${accent}-600">
            <i data-lucide="${icon}" class="w-5 h-5"></i>
          </div>
          ${changeHtml}
        </div>
        <p class="text-sm text-slate-500 mb-1">${title}</p>
        <p class="text-2xl font-bold tracking-tight">
          ${typeof value === 'number' ? EcoUtils.formatNumber(value, value % 1 === 0 ? 0 : 1) : value}
          <span class="text-sm font-medium text-slate-400">${unit}</span>
        </p>
      </div>`;
  },
  sectionHeader(title, subtitle = '', actionHtml = '') {
    return `
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h3 class="text-lg font-semibold text-cocoa-900">${title}</h3>
          ${subtitle ? `<p class="text-sm text-slate-500 mt-0.5">${subtitle}</p>` : ''}
        </div>
        ${actionHtml ? `<div class="flex items-center gap-2">${actionHtml}</div>` : ''}
      </div>`;
  },
  badge(status) {
    const map = {
      running: { cls: 'badge-success', label: 'Running' },
      idle: { cls: 'badge-info', label: 'Idle' },
      maintenance: { cls: 'badge-warning', label: 'Maintenance' },
      ok: { cls: 'badge-success', label: 'OK' },
      low: { cls: 'badge-warning', label: 'Low' },
      critical: { cls: 'badge-danger', label: 'Critical' },
      pass: { cls: 'badge-success', label: 'Pass' },
      fail: { cls: 'badge-danger', label: 'Fail' },
      review: { cls: 'badge-warning', label: 'Review' },
      processing: { cls: 'badge-info', label: 'Processing' },
      shipped: { cls: 'badge-success', label: 'Shipped' },
      pending: { cls: 'badge-warning', label: 'Pending' },
      completed: { cls: 'badge-success', label: 'Completed' },
      active: { cls: 'badge-success', label: 'Active' },
      leave: { cls: 'badge-warning', label: 'On Leave' },
      seasonal: { cls: 'badge-cocoa', label: 'Seasonal' },
      rd: { cls: 'badge-info', label: 'R&D' },
      prospect: { cls: 'badge-info', label: 'Prospect' },
      approved: { cls: 'badge-success', label: 'Approved' },
      rejected: { cls: 'badge-danger', label: 'Rejected' },
      'in-transit': { cls: 'badge-info', label: 'In Transit' },
      'out-for-delivery': { cls: 'badge-cocoa', label: 'Out for Delivery' },
      scheduled: { cls: 'badge-warning', label: 'Scheduled' },
      delivered: { cls: 'badge-success', label: 'Delivered' },
      available: { cls: 'badge-success', label: 'Available' },
      'on-route': { cls: 'badge-info', label: 'On Route' }
    };
    const m = map[status] || { cls: 'badge-info', label: status };
    return `<span class="badge ${m.cls}">${m.label}</span>`;
  },
  progress(percent, color = 'cocoa') {
    const p = EcoUtils.clamp(percent, 0, 100);
    return `<div class="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
      <div class="progress-bar h-full bg-${color}-500 rounded-full" style="width:${p}%"></div></div>`;
  },
  activityItem(item) {
    const icons = { alert: 'alert-triangle', success: 'check-circle', info: 'info' };
    const colors = { warning: 'text-amber-500', success: 'text-emerald-500', info: 'text-sky-500' };
    return `
      <div class="flex gap-3 py-3 border-b border-amber-50 last:border-0">
        <div class="mt-0.5 ${colors[item.severity] || colors.info}">
          <i data-lucide="${icons[item.type] || 'info'}" class="w-4 h-4"></i>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-slate-700">${item.text}</p>
          <p class="text-xs text-slate-400 mt-0.5">${EcoUtils.timeAgo(item.time)}</p>
        </div>
      </div>`;
  }
};
window.EcoComponents = EcoComponents;
