/**
 * CocoaForge Charts
 */
const EcoCharts = {
  instances: {},
  destroy(id) {
    if (this.instances[id]) { this.instances[id].destroy(); delete this.instances[id]; }
  },
  destroyAll() { Object.keys(this.instances).forEach(id => this.destroy(id)); },

  productionTrend(canvasId, data) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(d => d.day),
        datasets: [
          { label: 'Dark', data: data.map(d => d.dark), backgroundColor: '#643520', borderRadius: 4, stack: 'p' },
          { label: 'Milk', data: data.map(d => d.milk), backgroundColor: '#c87d35', borderRadius: 4, stack: 'p' },
          { label: 'White', data: data.map(d => d.white), backgroundColor: '#f0d9b8', borderRadius: 4, stack: 'p' },
          { label: 'Special', data: data.map(d => d.special), backgroundColor: '#964d25', borderRadius: 4, stack: 'p' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14, font: { size: 12 } } },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, grid: { color: 'rgba(148,163,184,0.15)' }, ticks: { callback: v => v >= 1000 ? (v/1000)+'k' : v } }
        }
      }
    });
  },

  simpleDoughnut(canvasId, labels, values, colors) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '60%',
        plugins: {
          legend: { position: 'right', labels: { usePointStyle: true, padding: 12, font: { size: 12 } } }
        }
      }
    });
  }
};
window.EcoCharts = EcoCharts;
