/**
 * CocoaForge - Mock factory data
 */
const FactoryData = {
  company: {
    name: 'CocoaForge Artisan Works',
    location: 'Zurich, Switzerland',
    founded: 1924,
    lines: 6,
    employees: 342
  },
  kpis: {
    dailyOutput: { value: 18420, unit: 'kg', change: 4.2 },
    qualityScore: { value: 97.4, unit: '%', change: 0.8 },
    activeOrders: { value: 47, unit: '', change: null },
    inventoryHealth: { value: 86, unit: '%', change: -2.1 },
    oee: { value: 82.5, unit: '%', change: 1.5 },
    wasteRate: { value: 1.8, unit: '%', change: -0.4 }
  },
  productionTrend: [
    { day: 'Mon', dark: 4200, milk: 5100, white: 1800, special: 900 },
    { day: 'Tue', dark: 4500, milk: 5300, white: 1900, special: 1100 },
    { day: 'Wed', dark: 4100, milk: 4900, white: 1700, special: 950 },
    { day: 'Thu', dark: 4800, milk: 5600, white: 2100, special: 1200 },
    { day: 'Fri', dark: 4700, milk: 5400, white: 2000, special: 1150 },
    { day: 'Sat', dark: 3200, milk: 3800, white: 1400, special: 700 },
    { day: 'Sun', dark: 1800, milk: 2100, white: 800, special: 400 }
  ],
  lines: [
    { id: 'L1', name: 'Conche Line A', product: 'Dark 70%', status: 'running', output: 820, target: 900, oee: 88 },
    { id: 'L2', name: 'Conche Line B', product: 'Milk Classic', status: 'running', output: 1100, target: 1200, oee: 91 },
    { id: 'L3', name: 'Tempering Unit 1', product: 'White & Specials', status: 'idle', output: 0, target: 600, oee: 0 },
    { id: 'L4', name: 'Moulding Line C', product: 'Bars & Tablets', status: 'running', output: 2400, target: 2500, oee: 85 },
    { id: 'L5', name: 'Enrobing Line', product: 'Pralines', status: 'maintenance', output: 0, target: 800, oee: 0 },
    { id: 'L6', name: 'Packaging Line 2', product: 'Gift Boxes', status: 'running', output: 1900, target: 2000, oee: 79 }
  ],
  inventory: [
    { id: 'INV-01', name: 'Cocoa Beans – Criollo', category: 'Raw', stock: 12400, unit: 'kg', min: 5000, status: 'ok' },
    { id: 'INV-02', name: 'Cocoa Beans – Forastero', category: 'Raw', stock: 28600, unit: 'kg', min: 10000, status: 'ok' },
    { id: 'INV-03', name: 'Cocoa Butter', category: 'Ingredient', stock: 4200, unit: 'kg', min: 3000, status: 'ok' },
    { id: 'INV-04', name: 'Sugar (Caster)', category: 'Ingredient', stock: 18500, unit: 'kg', min: 8000, status: 'ok' },
    { id: 'INV-05', name: 'Whole Milk Powder', category: 'Ingredient', stock: 2100, unit: 'kg', min: 2500, status: 'low' },
    { id: 'INV-06', name: 'Vanilla Extract', category: 'Flavor', stock: 180, unit: 'L', min: 100, status: 'ok' },
    { id: 'INV-07', name: 'Hazelnuts (Roasted)', category: 'Inclusion', stock: 890, unit: 'kg', min: 600, status: 'ok' },
    { id: 'INV-08', name: 'Packaging – Foil', category: 'Packaging', stock: 42000, unit: 'units', min: 20000, status: 'ok' },
    { id: 'INV-09', name: 'Gift Boxes (Medium)', category: 'Packaging', stock: 3200, unit: 'units', min: 5000, status: 'low' },
    { id: 'INV-10', name: 'Lecithin', category: 'Ingredient', stock: 450, unit: 'kg', min: 200, status: 'ok' }
  ],
  recipes: [
    { id: 'R-01', name: 'Dark 70% Classic', type: 'Dark', batchSize: 500, cocoa: 70, sugar: 29, butter: 1, time: 48, status: 'active' },
    { id: 'R-02', name: 'Milk Chocolate Original', type: 'Milk', batchSize: 600, cocoa: 35, sugar: 40, milk: 20, time: 36, status: 'active' },
    { id: 'R-03', name: 'White Vanilla Bean', type: 'White', batchSize: 400, cocoa: 0, sugar: 45, milk: 35, time: 24, status: 'active' },
    { id: 'R-04', name: 'Hazelnut Praline', type: 'Special', batchSize: 300, cocoa: 40, sugar: 25, nuts: 20, time: 42, status: 'active' },
    { id: 'R-05', name: 'Single Origin Ecuador', type: 'Dark', batchSize: 250, cocoa: 75, sugar: 24, butter: 1, time: 72, status: 'seasonal' },
    { id: 'R-06', name: 'Ruby Experiment', type: 'Special', batchSize: 100, cocoa: 47, sugar: 35, milk: 15, time: 30, status: 'rd' }
  ],
  qualityChecks: [
    { id: 'QC-2401', batch: 'B-88421', product: 'Dark 70%', score: 98.2, defects: 0, inspector: 'M. Keller', date: '2026-12-22', status: 'pass' },
    { id: 'QC-2402', batch: 'B-88422', product: 'Milk Classic', score: 96.5, defects: 2, inspector: 'A. Rossi', date: '2026-12-22', status: 'pass' },
    { id: 'QC-2403', batch: 'B-88418', product: 'Pralines', score: 91.0, defects: 8, inspector: 'M. Keller', date: '2026-12-21', status: 'review' },
    { id: 'QC-2404', batch: 'B-88415', product: 'White Vanilla', score: 99.1, defects: 0, inspector: 'S. Chen', date: '2026-12-21', status: 'pass' },
    { id: 'QC-2405', batch: 'B-88410', product: 'Gift Assortment', score: 94.8, defects: 3, inspector: 'A. Rossi', date: '2026-12-20', status: 'pass' },
    { id: 'QC-2406', batch: 'B-88405', product: 'Dark 70%', score: 88.2, defects: 12, inspector: 'M. Keller', date: '2026-12-19', status: 'fail' }
  ],
  orders: [
    { id: 'ORD-9021', customer: 'Harrods London', customerId: 'CUS-01', items: 12, qty: 2400, value: 18600, status: 'processing', due: '2026-12-28' },
    { id: 'ORD-9022', customer: 'La Maison du Chocolat', customerId: 'CUS-02', items: 8, qty: 1200, value: 9800, status: 'shipped', due: '2026-12-24' },
    { id: 'ORD-9023', customer: 'Swiss Airlines Catering', customerId: 'CUS-03', items: 5, qty: 5000, value: 22500, status: 'processing', due: '2026-12-30' },
    { id: 'ORD-9024', customer: 'Local Retail Chain', customerId: 'CUS-04', items: 15, qty: 8000, value: 31200, status: 'pending', due: '2027-01-05' },
    { id: 'ORD-9025', customer: 'Corporate Gifts AG', customerId: 'CUS-05', items: 20, qty: 1500, value: 14700, status: 'completed', due: '2026-12-20' },
    { id: 'ORD-9026', customer: 'Duty Free Zurich', customerId: 'CUS-06', items: 6, qty: 3200, value: 16800, status: 'processing', due: '2026-12-27' }
  ],
  customers: [
    { id: 'CUS-01', name: 'Harrods London', contact: 'James Whitmore', email: 'j.whitmore@harrods.com', phone: '+44 20 7730 1234', city: 'London', country: 'UK', orders: 28, totalSpend: 142000, status: 'active', tier: 'Platinum' },
    { id: 'CUS-02', name: 'La Maison du Chocolat', contact: 'Claire Dubois', email: 'c.dubois@lamaison.fr', phone: '+33 1 42 22 86 04', city: 'Paris', country: 'France', orders: 19, totalSpend: 87500, status: 'active', tier: 'Gold' },
    { id: 'CUS-03', name: 'Swiss Airlines Catering', contact: 'Hans Meier', email: 'h.meier@swiss.com', phone: '+41 44 564 00 00', city: 'Zurich', country: 'Switzerland', orders: 42, totalSpend: 210000, status: 'active', tier: 'Platinum' },
    { id: 'CUS-04', name: 'Local Retail Chain', contact: 'Anna Schneider', email: 'a.schneider@retail.ch', phone: '+41 44 123 45 67', city: 'Bern', country: 'Switzerland', orders: 56, totalSpend: 98000, status: 'active', tier: 'Silver' },
    { id: 'CUS-05', name: 'Corporate Gifts AG', contact: 'Peter Keller', email: 'p.keller@corpgifts.ch', phone: '+41 31 987 65 43', city: 'Basel', country: 'Switzerland', orders: 14, totalSpend: 52000, status: 'active', tier: 'Gold' },
    { id: 'CUS-06', name: 'Duty Free Zurich', contact: 'Maria Santos', email: 'm.santos@dfzurich.ch', phone: '+41 43 816 22 11', city: 'Zurich', country: 'Switzerland', orders: 33, totalSpend: 156000, status: 'active', tier: 'Platinum' },
    { id: 'CUS-07', name: 'Chocolate Box Tokyo', contact: 'Yuki Tanaka', email: 'y.tanaka@chobox.jp', phone: '+81 3 1234 5678', city: 'Tokyo', country: 'Japan', orders: 8, totalSpend: 41000, status: 'prospect', tier: 'Bronze' },
    { id: 'CUS-08', name: 'Berlin Gourmet Hub', contact: 'Lukas Weber', email: 'l.weber@berlingourmet.de', phone: '+49 30 555 1212', city: 'Berlin', country: 'Germany', orders: 11, totalSpend: 38500, status: 'active', tier: 'Silver' }
  ],
  deliveries: [
    { id: 'DEL-501', orderId: 'ORD-9022', customer: 'La Maison du Chocolat', driver: 'Marco Rossi', driverId: 'DRV-01', vehicle: 'Van-12', origin: 'Zurich Plant', destination: 'Paris, FR', status: 'in-transit', eta: '2026-12-24 14:00', packages: 48 },
    { id: 'DEL-502', orderId: 'ORD-9021', customer: 'Harrods London', driver: 'Marco Rossi', driverId: 'DRV-01', vehicle: 'Van-12', origin: 'Zurich Plant', destination: 'London, UK', status: 'scheduled', eta: '2026-12-28 10:00', packages: 96 },
    { id: 'DEL-503', orderId: 'ORD-9026', customer: 'Duty Free Zurich', driver: 'Elena Novak', vehicle: 'Van-03', origin: 'Zurich Plant', destination: 'Zurich Airport', status: 'out-for-delivery', eta: '2026-12-23 16:30', packages: 64 },
    { id: 'DEL-504', orderId: 'ORD-9023', customer: 'Swiss Airlines Catering', driver: 'Thomas Berger', vehicle: 'Truck-07', origin: 'Zurich Plant', destination: 'Zurich Airport Hub', status: 'scheduled', eta: '2026-12-30 08:00', packages: 120 },
    { id: 'DEL-505', orderId: 'ORD-9025', customer: 'Corporate Gifts AG', driver: 'Marco Rossi', driverId: 'DRV-01', vehicle: 'Van-12', origin: 'Zurich Plant', destination: 'Basel, CH', status: 'delivered', eta: '2026-12-20 11:00', packages: 40 },
    { id: 'DEL-506', orderId: 'ORD-9024', customer: 'Local Retail Chain', driver: 'Unassigned', vehicle: '—', origin: 'Zurich Plant', destination: 'Bern, CH', status: 'pending', eta: '2027-01-05 09:00', packages: 160 }
  ],
  // DEL-507 pre-assigned for delivery demo login
  // (injected below in deliveries array)
  drivers: [
    { id: 'DRV-01', name: 'Marco Rossi', vehicle: 'Van-12', status: 'on-route', deliveriesToday: 2, phone: '+41 79 111 22 33' },
    { id: 'DRV-02', name: 'Elena Novak', vehicle: 'Van-03', status: 'on-route', deliveriesToday: 1, phone: '+41 79 222 33 44' },
    { id: 'DRV-03', name: 'Thomas Berger', vehicle: 'Truck-07', status: 'available', deliveriesToday: 0, phone: '+41 79 333 44 55' },
    { id: 'DRV-04', name: 'Sofia Klein', vehicle: 'Van-08', status: 'available', deliveriesToday: 0, phone: '+41 79 444 55 66' }
  ],
  employees: [
    { id: 'E-01', name: 'Marco Keller', role: 'QC Manager', shift: 'Day', line: 'All', status: 'active' },
    { id: 'E-02', name: 'Anna Rossi', role: 'Line Operator', shift: 'Day', line: 'L2', status: 'active' },
    { id: 'E-03', name: 'Sophie Chen', role: 'Pastry Chef', shift: 'Day', line: 'L5', status: 'active' },
    { id: 'E-04', name: 'Thomas Berger', role: 'Maintenance', shift: 'Night', line: 'All', status: 'active' },
    { id: 'E-05', name: 'Lena Hofmann', role: 'Packaging Lead', shift: 'Day', line: 'L6', status: 'active' },
    { id: 'E-06', name: 'Jonas Weber', role: 'Line Operator', shift: 'Night', line: 'L1', status: 'leave' },
    { id: 'E-07', name: 'Elena Petrova', role: 'Recipe Developer', shift: 'Day', line: 'R&D', status: 'active' },
    { id: 'E-08', name: 'David Müller', role: 'Warehouse', shift: 'Day', line: 'Inv', status: 'active' }
  ],

  products: [
    { id: 'P-01', name: 'Dark 70% Bar', category: 'Dark', price: 4.90, unit: '100g bar', stock: 2400,
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop',
      desc: 'Intense single-origin dark chocolate with notes of red fruit.' },
    { id: 'P-02', name: 'Milk Classic Tablet', category: 'Milk', price: 3.80, unit: '100g', stock: 3200,
      image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=300&fit=crop',
      desc: 'Creamy Swiss milk chocolate, our bestseller since 1924.' },
    { id: 'P-03', name: 'White Vanilla Bean', category: 'White', price: 4.20, unit: '90g', stock: 1100,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
      desc: 'Ivory white chocolate with real Madagascar vanilla.' },
    { id: 'P-04', name: 'Hazelnut Praline Box', category: 'Special', price: 18.50, unit: '12 pcs', stock: 480,
      image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&h=300&fit=crop',
      desc: 'Roasted Piedmont hazelnuts in milk chocolate shells.' },
    { id: 'P-05', name: 'Gift Assortment', category: 'Gift', price: 32.00, unit: 'box', stock: 220,
      image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=300&fit=crop',
      desc: '16-piece mixed assortment in a signature gift box.' },
    { id: 'P-06', name: 'Ruby Berry Bar', category: 'Special', price: 5.50, unit: '85g', stock: 640,
      image: 'https://images.unsplash.com/photo-1606312118475-56fd4c0a0e3b?w=400&h=300&fit=crop',
      desc: 'Naturally pink ruby chocolate with berry acidity.' },
    { id: 'P-07', name: 'Ecuador 75% Origin', category: 'Dark', price: 6.90, unit: '70g', stock: 900,
      image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=300&fit=crop',
      desc: 'Single-origin Ecuador Nacional cacao, limited batch.' },
    { id: 'P-08', name: 'Truffle Collection', category: 'Gift', price: 24.00, unit: '9 pcs', stock: 310,
      image: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=400&h=300&fit=crop',
      desc: 'Hand-rolled truffles: dark, milk, champagne, sea salt.' }
  ],

  leaveRequests: [
    { id: 'LV-01', employeeId: 'E-06', employeeName: 'Jonas Weber', role: 'Line Operator', type: 'Annual Leave', from: '2026-12-30', to: '2027-01-03', days: 3, reason: 'Family visit', status: 'pending', requestedAt: '2026-12-28T10:00:00Z' },
    { id: 'LV-02', employeeId: 'E-03', employeeName: 'Sophie Chen', role: 'Pastry Chef', type: 'Sick Leave', from: '2026-12-29', to: '2026-12-29', days: 1, reason: 'Medical appointment', status: 'pending', requestedAt: '2026-12-28T14:20:00Z' },
    { id: 'LV-03', employeeId: 'E-02', employeeName: 'Anna Rossi', role: 'Line Operator', type: 'Annual Leave', from: '2027-01-10', to: '2027-01-17', days: 6, reason: 'Holiday travel', status: 'approved', requestedAt: '2026-12-15T09:00:00Z', decidedBy: 'Admin User' },
    { id: 'LV-04', employeeId: 'E-05', employeeName: 'Lena Hofmann', role: 'Packaging Lead', type: 'Personal', from: '2026-12-20', to: '2026-12-20', days: 1, reason: 'Personal errand', status: 'rejected', requestedAt: '2026-12-18T11:00:00Z', decidedBy: 'Admin User' }
  ],
  activity: [
    { id: 1, type: 'alert', text: 'Milk powder stock below minimum threshold', time: '2026-12-28T08:14:00Z', severity: 'warning' },
    { id: 2, type: 'success', text: 'Batch B-88422 passed QC with 96.5 score', time: '2026-12-28T07:40:00Z', severity: 'success' },
    { id: 3, type: 'info', text: 'Order ORD-9022 marked as shipped to La Maison du Chocolat', time: '2026-12-27T16:20:00Z', severity: 'info' },
    { id: 4, type: 'alert', text: 'Enrobing Line scheduled for maintenance', time: '2026-12-27T09:00:00Z', severity: 'warning' },
    { id: 5, type: 'success', text: 'Daily output target exceeded by 4.2%', time: '2026-12-27T18:00:00Z', severity: 'success' },
    { id: 6, type: 'info', text: 'Delivery DEL-503 out for delivery to Zurich Airport', time: '2026-12-28T09:30:00Z', severity: 'info' }
  ]
};
window.FactoryData = FactoryData;
