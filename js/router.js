/**
 * CocoaForge Router – fixed actions + role dashboards + leaves
 */
const EcoRouter = {
  current: null,
  _hashBound: false,
  _navBound: false,

  titles: {
    dashboard:  { title: 'Dashboard', subtitle: 'Your role overview' },
    production: { title: 'Production Lines', subtitle: 'Line status and OEE' },
    inventory:  { title: 'Inventory', subtitle: 'Stock and reorders' },
    recipes:    { title: 'Recipes', subtitle: 'Formulations and batches' },
    catalog:    { title: 'Product Catalog', subtitle: 'Browse and order with images' },
    quality:    { title: 'Quality Control', subtitle: 'Inspections' },
    orders:     { title: 'Orders', subtitle: 'Order management' },
    customers:  { title: 'Customers', subtitle: 'Client accounts' },
    delivery:   { title: 'Delivery', subtitle: 'Shipments and drivers' },
    employees:  { title: 'Employees', subtitle: 'Team roster' },
    leaves:     { title: 'Leave Requests', subtitle: 'Request and approve leave' },
    settings:   { title: 'Settings', subtitle: 'Account preferences' }
  },

  init() {
    if (!this._hashBound) {
      window.addEventListener('hashchange', () => this.handle());
      this._hashBound = true;
    }
    this.bindNav();
    const allowed = Auth.allowedPages();
    let page = (location.hash || '#dashboard').replace(/^#/, '') || 'dashboard';
    if (!allowed.includes(page)) page = allowed[0] || 'dashboard';
    if (location.hash !== '#' + page) location.hash = '#' + page;
    else this.navigate(page);
  },

  bindNav() {
    document.querySelectorAll('.nav-link').forEach(link => {
      const clone = link.cloneNode(true);
      link.parentNode.replaceChild(clone, link);
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        if (!page) return;
        if (!Auth.canAccess(page)) {
          EcoUtils.toast('Access denied for your role', 'error');
          return;
        }
        if (location.hash !== '#' + page) location.hash = '#' + page;
        else this.navigate(page);
      });
    });
    this._navBound = true;
  },

  handle() {
    if (!Auth.isLoggedIn()) { if (typeof showLogin === 'function') showLogin(); return; }
    let page = (location.hash || '#dashboard').replace(/^#/, '') || 'dashboard';
    if (!Auth.canAccess(page)) page = Auth.allowedPages()[0] || 'dashboard';
    this.navigate(page);
  },

  navigate(page) {
    if (!this.titles[page]) page = 'dashboard';
    this.current = page;
    document.querySelectorAll('.nav-link').forEach(link => {
      const active = link.getAttribute('data-page') === page;
      link.classList.toggle('active', active);
      if (active) { link.classList.add('text-cocoa-700', 'bg-cocoa-50'); link.classList.remove('text-slate-600'); }
      else { link.classList.remove('text-cocoa-700', 'bg-cocoa-50'); link.classList.add('text-slate-600'); }
    });
    const meta = this.titles[page];
    const t = document.getElementById('page-title');
    const s = document.getElementById('page-subtitle');
    if (t) t.textContent = meta.title;
    if (s) s.textContent = meta.subtitle;
    const container = document.getElementById('app-content');
    if (!container) return;
    if (window.EcoCharts) EcoCharts.destroyAll();
    container.innerHTML = '';
    container.classList.remove('fade-in');
    const renderer = this.pages[page] || this.pages.dashboard;
    container.innerHTML = renderer.call(this);
    container.classList.add('fade-in');
    if (window.lucide) lucide.createIcons();
    if (this.setup[page]) this.setup[page]();
    this.closeSidebar();
  },

  openSidebar() {
    document.getElementById('sidebar')?.classList.remove('-translate-x-full');
    document.getElementById('sidebar')?.classList.add('translate-x-0');
    document.getElementById('overlay')?.classList.remove('hidden');
  },
  closeSidebar() {
    document.getElementById('sidebar')?.classList.add('-translate-x-full');
    document.getElementById('sidebar')?.classList.remove('translate-x-0');
    document.getElementById('overlay')?.classList.add('hidden');
  },

  openNotifications() {
    Modal.open({
      title: 'Notifications',
      bodyHtml: `<div class="max-h-80 overflow-y-auto">${FactoryData.activity.map(a => EcoComponents.activityItem(a)).join('')}</div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white" data-close="1">Close</button>`,
      onOpen: (r) => { if (window.lucide) lucide.createIcons({ nodes: [r] }); }
    });
  },

  openLineDetail(id) {
    if (!Auth.can('manageProduction') && Auth.role() !== 'admin') {
      // allow view for admin always; operator via can
    }
    if (!Auth.can('manageProduction')) { EcoUtils.toast('Production controls are for operators', 'error'); return; }
    const l = FactoryData.lines.find(x => x.id === id);
    if (!l) return;
    Modal.open({
      title: l.name,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Product</span><span class="font-medium">${l.product}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(l.status)}</div>
        <div class="flex justify-between"><span class="text-slate-500">Output / Target</span><span>${l.output} / ${l.target} kg</span></div>
        <div class="flex justify-between"><span class="text-slate-500">OEE</span><span class="font-medium">${l.oee}%</span></div>
        ${EcoComponents.progress(l.target ? (l.output/l.target)*100 : 0)}
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        <button type="button" id="m-line-act" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white">${l.status==='running'?'Pause Line':l.status==='idle'?'Start Line':'OK'}</button>`,
      onOpen: (root) => {
        root.querySelector('#m-line-act')?.addEventListener('click', () => {
          if (l.status === 'running') { l.status = 'idle'; l.output = 0; l.oee = 0; }
          else if (l.status === 'idle') { l.status = 'running'; l.output = Math.round(l.target * 0.9); l.oee = 88; }
          Modal.close();
          EcoUtils.toast(l.name + ' is now ' + l.status, 'success');
          if (EcoRouter.current === 'production' || EcoRouter.current === 'dashboard') EcoRouter.navigate(EcoRouter.current);
        });
      }
    });
  },

  openReorder(id) {
    if (!Auth.can('manageInventory')) { EcoUtils.toast('You cannot reorder stock with this role', 'error'); return; }
    const item = FactoryData.inventory.find(x => x.id === id);
    if (!item) { EcoUtils.toast('Item not found', 'error'); return; }
    const suggested = Math.max(item.min, item.min * 2 - item.stock);
    Modal.open({
      title: 'Reorder: ' + item.name,
      bodyHtml: `<div class="space-y-4 text-sm">
        <div class="p-3 rounded-xl bg-amber-50 flex justify-between"><span>Current stock</span><strong>${EcoUtils.formatNumber(item.stock)} ${item.unit}</strong></div>
        <div class="flex justify-between"><span class="text-slate-500">Minimum level</span><span>${EcoUtils.formatNumber(item.min)} ${item.unit}</span></div>
        <div>
          <label class="block font-medium mb-1">Order quantity (${item.unit})</label>
          <input type="number" id="m-reorder-qty" min="1" value="${suggested}" class="w-full px-3 py-2 border border-amber-200 rounded-xl" />
        </div>
        <div>
          <label class="block font-medium mb-1">Note</label>
          <textarea id="m-reorder-note" rows="2" class="w-full px-3 py-2 border border-amber-200 rounded-xl">Standard replenishment order</textarea>
        </div>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Cancel</button>
        <button type="button" id="m-reorder-go" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Submit Reorder</button>`,
      onOpen: (root) => {
        root.querySelector('#m-reorder-go')?.addEventListener('click', () => {
          const qty = Number(root.querySelector('#m-reorder-qty')?.value) || 0;
          if (qty < 1) { EcoUtils.toast('Enter a valid quantity', 'warning'); return; }
          item.stock += qty;
          if (item.stock >= item.min) item.status = 'ok';
          Modal.close();
          EcoUtils.toast('Reorder confirmed: +' + qty + ' ' + item.unit + ' of ' + item.name, 'success');
          EcoRouter.navigate('inventory');
        });
      }
    });
  },

  openRecipe(id) {
    if (!Auth.can('manageRecipes')) { EcoUtils.toast('Only operators can run production batches', 'error'); return; }
    const r = FactoryData.recipes.find(x => x.id === id);
    if (!r) return;
    Modal.open({
      title: r.name,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Type</span><span>${r.type}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Batch size</span><span class="font-medium">${r.batchSize} kg</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Process time</span><span>${r.time} h</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(r.status)}</div>
        <hr class="border-amber-100"/>
        ${r.cocoa!=null?`<div class="flex justify-between"><span class="text-slate-500">Cocoa</span><span>${r.cocoa}%</span></div>`:''}
        ${r.sugar!=null?`<div class="flex justify-between"><span class="text-slate-500">Sugar</span><span>${r.sugar}%</span></div>`:''}
        ${r.milk!=null?`<div class="flex justify-between"><span class="text-slate-500">Milk</span><span>${r.milk}%</span></div>`:''}
        ${r.butter!=null?`<div class="flex justify-between"><span class="text-slate-500">Butter</span><span>${r.butter}%</span></div>`:''}
        ${r.nuts!=null?`<div class="flex justify-between"><span class="text-slate-500">Nuts</span><span>${r.nuts}%</span></div>`:''}
        <div class="mt-2">
          <label class="block font-medium mb-1">Number of batches</label>
          <input type="number" id="m-recipe-n" min="1" value="1" class="w-full px-3 py-2 border border-amber-200 rounded-xl"/>
        </div>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        <button type="button" id="m-recipe-run" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Start Production</button>`,
      onOpen: (root) => {
        root.querySelector('#m-recipe-run')?.addEventListener('click', () => {
          const n = Number(root.querySelector('#m-recipe-n')?.value) || 1;
          Modal.close();
          EcoUtils.toast('Production started: ' + n + ' batch(es) of ' + r.name + ' (' + (r.batchSize * n) + ' kg)', 'success');
        });
      }
    });
  },

  openProduct(id) {
    const p = (FactoryData.products || []).find(x => x.id === id);
    if (!p) return;
    const fb = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23c87d35' width='400' height='300'/%3E%3Ctext x='200' y='155' text-anchor='middle' fill='white' font-size='24'%3EChocolate%3C/text%3E%3C/svg%3E";
    Modal.open({
      title: p.name, wide: true,
      bodyHtml: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-cover rounded-xl" onerror="this.src='${fb}'"/>
        <div class="space-y-3 text-sm">
          <p class="text-slate-600">${p.desc}</p>
          <div class="flex justify-between"><span class="text-slate-500">Category</span><span>${p.category}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Stock</span><span>${EcoUtils.formatNumber(p.stock)}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Price</span><span class="text-xl font-bold text-cocoa-700">€${p.price.toFixed(2)}</span></div>
          <div><label class="block font-medium mb-1">Qty</label>
          <input type="number" id="m-prod-qty" min="1" value="1" class="w-full px-3 py-2 border border-amber-200 rounded-xl"/></div>
        </div></div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        <button type="button" id="m-prod-add" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Add to Cart</button>`,
      onOpen: (root) => {
        root.querySelector('#m-prod-add')?.addEventListener('click', () => {
          const qty = parseInt(root.querySelector('#m-prod-qty')?.value, 10) || 1;
          Cart.add(p, qty);
          Modal.close();
        });
      }
    });
  },

  openQC(id) {
    const q = FactoryData.qualityChecks.find(x => x.id === id);
    if (!q) return;
    Modal.open({
      title: 'QC ' + q.id,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Batch</span><span>${q.batch}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Product</span><span>${q.product}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Score</span><span class="font-bold">${q.score}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Defects</span><span>${q.defects}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Inspector</span><span>${q.inspector}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(q.status)}</div>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        ${(q.status==='review'||q.status==='fail')?`<button type="button" id="m-qc-ok" class="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white">Approve</button>
        <button type="button" id="m-qc-no" class="px-4 py-2 text-sm rounded-lg border border-red-200 text-red-600">Reject</button>`:''}`,
      onOpen: (root) => {
        root.querySelector('#m-qc-ok')?.addEventListener('click', () => { q.status='pass'; Modal.close(); EcoUtils.toast(q.id+' approved','success'); EcoRouter.navigate('quality'); });
        root.querySelector('#m-qc-no')?.addEventListener('click', () => { q.status='fail'; Modal.close(); EcoUtils.toast(q.id+' rejected','warning'); EcoRouter.navigate('quality'); });
      }
    });
  },


  openOrder(id) {
    const o = FactoryData.orders.find(x => x.id === id);
    if (!o) return;
    const role = Auth.role();
    const canChange = Auth.can('changeOrderStatus');
    const isCustomer = role === 'customer';

    let nextBtn = '';
    if (canChange) {
      if (o.status === 'pending') nextBtn = `<button type="button" id="m-ord" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white">Start Processing</button>`;
      else if (o.status === 'processing') nextBtn = `<button type="button" id="m-ord" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white">Mark Ready to Ship</button>`;
      else if (o.status === 'shipped') nextBtn = `<button type="button" id="m-ord" class="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white">Mark Completed</button>`;
    }
    let assignBtn = '';
    if (Auth.can('assignDelivery') && (o.status === 'processing' || o.status === 'shipped')) {
      assignBtn = `<button type="button" id="m-ord-assign" class="px-4 py-2 text-sm rounded-lg border border-cocoa-300 text-cocoa-700">Assign Delivery</button>`;
    }

    Modal.open({
      title: (isCustomer ? 'Track Order ' : 'Order ') + o.id,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Customer</span><span class="font-medium">${o.customer}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Qty</span><span>${EcoUtils.formatNumber(o.qty)} kg</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Value</span><span class="font-bold">€${EcoUtils.formatNumber(o.value)}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Due</span><span>${o.due}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(o.status)}</div>
        ${isCustomer ? `<p class="text-xs text-slate-400 mt-3 p-3 bg-amber-50 rounded-xl">You can track this order. Status is updated by the shop when your order is processed and shipped.</p>` : ''}
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>${assignBtn}${nextBtn}`,
      onOpen: (root) => {
        root.querySelector('#m-ord')?.addEventListener('click', () => {
          if (!Auth.can('changeOrderStatus')) { EcoUtils.toast('You cannot change order status', 'error'); return; }
          if (o.status === 'pending') o.status = 'processing';
          else if (o.status === 'processing') o.status = 'shipped';
          else if (o.status === 'shipped') o.status = 'completed';
          Modal.close();
          EcoUtils.toast(o.id + ' updated to ' + o.status, 'success');
          EcoRouter.navigate('orders');
        });
        root.querySelector('#m-ord-assign')?.addEventListener('click', () => {
          Modal.close();
          EcoRouter.assignDeliveryForOrder(o);
        });
      }
    });
  },

  assignDeliveryForOrder(order) {
    if (!Auth.can('assignDelivery')) { EcoUtils.toast('Only owner/admin can assign delivery', 'error'); return; }
    const existing = FactoryData.deliveries.find(d => d.orderId === order.id);
    Modal.open({
      title: 'Assign Delivery – ' + order.id,
      bodyHtml: `<div class="space-y-3 text-sm">
        <p>Customer: <strong>${order.customer}</strong></p>
        <p>Order value: <strong>€${EcoUtils.formatNumber(order.value)}</strong></p>
        <div>
          <label class="block font-medium mb-1">Select delivery person</label>
          <select id="m-asg-drv" class="w-full px-3 py-2 border border-amber-200 rounded-xl">
            ${FactoryData.drivers.map(dr => `<option value="${dr.id}">${dr.name} (${dr.vehicle}) – ${dr.status}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-medium mb-1">Destination</label>
          <input type="text" id="m-asg-dest" class="w-full px-3 py-2 border border-amber-200 rounded-xl" value="${order.customer}" />
        </div>
        <div>
          <label class="block font-medium mb-1">Packages</label>
          <input type="number" id="m-asg-pkg" min="1" value="${Math.max(1, Math.round(order.qty/50))}" class="w-full px-3 py-2 border border-amber-200 rounded-xl" />
        </div>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Cancel</button>
        <button type="button" id="m-asg-go" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Confirm Assignment</button>`,
      onOpen: (root) => {
        root.querySelector('#m-asg-go')?.addEventListener('click', () => {
          const drId = root.querySelector('#m-asg-drv')?.value;
          const dr = FactoryData.drivers.find(x => x.id === drId);
          if (!dr) { EcoUtils.toast('Select a driver', 'warning'); return; }
          const dest = root.querySelector('#m-asg-dest')?.value || order.customer;
          const pkg = Number(root.querySelector('#m-asg-pkg')?.value) || 1;
          if (existing) {
            existing.driver = dr.name;
            existing.driverId = dr.id;
            existing.vehicle = dr.vehicle;
            existing.destination = dest;
            existing.packages = pkg;
            existing.status = 'scheduled';
          } else {
            const id = 'DEL-' + (500 + FactoryData.deliveries.length + 1);
            FactoryData.deliveries.unshift({
              id, orderId: order.id, customer: order.customer, driver: dr.name, driverId: dr.id,
              vehicle: dr.vehicle, origin: 'Zurich Plant', destination: dest,
              status: 'scheduled', eta: order.due + ' 10:00', packages: pkg
            });
          }
          if (order.status === 'processing') order.status = 'shipped';
          dr.status = 'on-route';
          Modal.close();
          EcoUtils.toast('Delivery assigned to ' + dr.name + '. They will see it in their jobs.', 'success');
          if (Auth.canAccess('delivery')) EcoRouter.navigate('delivery');
          else EcoRouter.navigate('orders');
        });
      }
    });
  },

  openCustomer(id) {
    if (!Auth.can('contactCustomer') && Auth.role() !== 'admin') {
      EcoUtils.toast('Customer management is for shop owner', 'error'); return;
    }
    const c = FactoryData.customers.find(x => x.id === id);
    if (!c) return;
    Modal.open({
      title: c.name, wide: true,
      bodyHtml: `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div class="space-y-2">
          <p class="font-medium text-cocoa-800">Contact details</p>
          <div class="flex justify-between"><span class="text-slate-500">Contact</span><span>${c.contact}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Email</span><span class="text-xs break-all">${c.email}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Phone</span><span>${c.phone}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Location</span><span>${c.city}, ${c.country}</span></div>
        </div>
        <div class="space-y-2">
          <p class="font-medium text-cocoa-800">Account</p>
          <div class="flex justify-between"><span class="text-slate-500">Tier</span><span class="badge badge-cocoa">${c.tier}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Orders</span><span>${c.orders}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Spend</span><span class="font-bold">€${EcoUtils.formatNumber(c.totalSpend)}</span></div>
        </div>
      </div>
      <div class="mt-4 p-3 rounded-xl bg-amber-50 text-sm">
        <p class="font-medium mb-1">Send message</p>
        <textarea id="m-cust-msg" rows="3" class="w-full px-3 py-2 border border-amber-200 rounded-xl" placeholder="Type your message to ${c.contact}…"></textarea>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        <button type="button" id="m-cust-call" class="px-4 py-2 text-sm rounded-lg border border-cocoa-300 text-cocoa-700">Call</button>
        <button type="button" id="m-cust-send" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Send Message</button>`,
      onOpen: (root) => {
        root.querySelector('#m-cust-call')?.addEventListener('click', () => {
          EcoUtils.toast('Calling ' + c.phone + ' …', 'info');
        });
        root.querySelector('#m-cust-send')?.addEventListener('click', () => {
          const msg = (root.querySelector('#m-cust-msg')?.value || '').trim();
          if (!msg) { EcoUtils.toast('Please type a message first', 'warning'); return; }
          Modal.close();
          EcoUtils.toast('Message sent to ' + c.email, 'success');
        });
      }
    });
  },


  openDelivery(id) {
    const d = FactoryData.deliveries.find(x => x.id === id);
    if (!d) return;
    const role = Auth.role();
    const user = Auth.currentUser();
    // Delivery person may only open their own jobs
    if (role === 'delivery') {
      const myName = user.driverName || user.name;
      if (d.driver !== myName && d.driverId !== user.driverId) {
        EcoUtils.toast('This job is not assigned to you', 'error');
        return;
      }
    }

    const canAssign = Auth.can('assignDelivery') && (d.status === 'pending' || d.status === 'scheduled');
    const canDeliver = Auth.can('markDelivered') && (d.status === 'in-transit' || d.status === 'out-for-delivery' || d.status === 'scheduled');
    const canStart = Auth.can('markOutForDelivery') && (d.status === 'scheduled' || d.status === 'pending');

    let footer = `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>`;
    if (canAssign) {
      footer += `<button type="button" id="m-del-go" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Assign & Dispatch</button>`;
    }
    if (canStart && role === 'delivery') {
      footer += `<button type="button" id="m-del-start" class="px-4 py-2 text-sm rounded-lg bg-sky-600 text-white font-medium">Start Delivery</button>`;
    }
    if (canDeliver && (d.status === 'in-transit' || d.status === 'out-for-delivery')) {
      footer += `<button type="button" id="m-del-done" class="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white font-medium">Mark Delivered</button>`;
    }

    Modal.open({
      title: 'Delivery Job ' + d.id,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Order</span><span class="font-medium">${d.orderId}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Customer</span><span>${d.customer}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Route</span><span>${d.origin} → ${d.destination}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Packages</span><span>${d.packages}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">ETA</span><span>${d.eta}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Assigned driver</span><span class="font-medium">${d.driver}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Vehicle</span><span>${d.vehicle}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(d.status)}</div>
        ${canAssign ? `<div class="mt-2">
          <label class="block font-medium mb-1">Assign / reassign driver</label>
          <select id="m-del-drv" class="w-full px-3 py-2 border border-amber-200 rounded-xl">
            ${FactoryData.drivers.map(dr => `<option value="${dr.id}" ${dr.name===d.driver?'selected':''}>${dr.name} (${dr.vehicle}) – ${dr.status}</option>`).join('')}
          </select>
        </div>` : ''}
        ${role === 'delivery' ? `<p class="text-xs text-slate-500 p-3 bg-sky-50 rounded-xl mt-2">Start the run when you leave the plant, then mark delivered when the customer receives the package.</p>` : ''}
      </div>`,
      footerHtml: footer,
      onOpen: (root) => {
        root.querySelector('#m-del-go')?.addEventListener('click', () => {
          if (!Auth.can('assignDelivery')) return;
          const drId = root.querySelector('#m-del-drv')?.value;
          const dr = FactoryData.drivers.find(x => x.id === drId);
          if (!dr) { EcoUtils.toast('Select a driver', 'warning'); return; }
          d.driver = dr.name;
          d.driverId = dr.id;
          d.vehicle = dr.vehicle;
          d.status = 'scheduled';
          dr.status = 'on-route';
          Modal.close();
          EcoUtils.toast(d.id + ' assigned to ' + dr.name, 'success');
          EcoRouter.navigate('delivery');
        });
        root.querySelector('#m-del-start')?.addEventListener('click', () => {
          d.status = 'out-for-delivery';
          Modal.close();
          EcoUtils.toast(d.id + ' is out for delivery', 'success');
          EcoRouter.navigate('delivery');
        });
        root.querySelector('#m-del-done')?.addEventListener('click', () => {
          d.status = 'delivered';
          // complete linked order
          const ord = FactoryData.orders.find(o => o.id === d.orderId);
          if (ord && ord.status === 'shipped') ord.status = 'completed';
          Modal.close();
          EcoUtils.toast(d.id + ' delivered to ' + d.customer, 'success');
          EcoRouter.navigate('delivery');
        });
      }
    });
  },

  openDriver(id) {
    if (!Auth.can('assignDelivery')) {
      EcoUtils.toast('Only shop owner / admin can assign jobs to drivers', 'error');
      return;
    }
    const dr = FactoryData.drivers.find(x => x.id === id);
    if (!dr) return;
    const pending = FactoryData.deliveries.filter(d => d.status === 'pending' || d.status === 'scheduled' || d.driver === 'Unassigned');
    // Also include orders ready to ship without delivery yet
    const readyOrders = FactoryData.orders.filter(o =>
      (o.status === 'processing' || o.status === 'shipped') &&
      !FactoryData.deliveries.some(d => d.orderId === o.id && d.status !== 'delivered')
    );

    Modal.open({
      title: 'Assign job to ' + dr.name,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Vehicle</span><span class="font-medium">${dr.vehicle}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Phone</span><span>${dr.phone}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(dr.status==='available'?'active':'processing')}</div>
        ${pending.length ? `<div class="mt-3">
          <label class="block font-medium mb-1">Pending / scheduled delivery</label>
          <select id="m-drv-del" class="w-full px-3 py-2 border border-amber-200 rounded-xl">
            ${pending.map(d => `<option value="${d.id}">${d.id} – ${d.customer} (${d.status})</option>`).join('')}
          </select>
        </div>` : '<p class="text-xs text-slate-400 mt-2">No pending delivery records.</p>'}
        ${readyOrders.length ? `<div class="mt-3">
          <label class="block font-medium mb-1">Or create from ready order</label>
          <select id="m-drv-ord" class="w-full px-3 py-2 border border-amber-200 rounded-xl">
            <option value="">— optional —</option>
            ${readyOrders.map(o => `<option value="${o.id}">${o.id} – ${o.customer}</option>`).join('')}
          </select>
        </div>` : ''}
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Cancel</button>
        <button type="button" id="m-drv-go" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Assign Job</button>`,
      onOpen: (root) => {
        root.querySelector('#m-drv-go')?.addEventListener('click', () => {
          const delId = root.querySelector('#m-drv-del')?.value;
          const ordId = root.querySelector('#m-drv-ord')?.value;
          let d = delId ? FactoryData.deliveries.find(x => x.id === delId) : null;
          if (!d && ordId) {
            const o = FactoryData.orders.find(x => x.id === ordId);
            if (o) {
              d = {
                id: 'DEL-' + (500 + FactoryData.deliveries.length + 1),
                orderId: o.id, customer: o.customer, driver: dr.name, driverId: dr.id,
                vehicle: dr.vehicle, origin: 'Zurich Plant', destination: o.customer,
                status: 'scheduled', eta: o.due + ' 10:00', packages: Math.max(1, Math.round(o.qty/50))
              };
              FactoryData.deliveries.unshift(d);
              if (o.status === 'processing') o.status = 'shipped';
            }
          }
          if (!d) { EcoUtils.toast('Select a delivery or order to assign', 'warning'); return; }
          d.driver = dr.name;
          d.driverId = dr.id;
          d.vehicle = dr.vehicle;
          d.status = 'scheduled';
          dr.status = 'on-route';
          dr.deliveriesToday = (dr.deliveriesToday || 0) + 1;
          Modal.close();
          EcoUtils.toast(d.id + ' assigned to ' + dr.name + ' – they can start delivery after login', 'success');
          EcoRouter.navigate('delivery');
        });
      }
    });
  },

  openEmployee(id) {
    const e = FactoryData.employees.find(x => x.id === id);
    if (!e) return;
    Modal.open({
      title: e.name,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Role</span><span class="font-medium">${e.role}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Shift</span><span>${e.shift}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Area</span><span>${e.line}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(e.status)}</div>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white" data-close="1">Close</button>`
    });
  },

  openLeave(id) {
    const lv = FactoryData.leaveRequests.find(x => x.id === id);
    if (!lv) return;
    const canDecide = Auth.role() === 'admin' || Auth.role() === 'owner';
    Modal.open({
      title: 'Leave ' + lv.id,
      bodyHtml: `<div class="space-y-3 text-sm">
        <div class="flex justify-between"><span class="text-slate-500">Employee</span><span class="font-medium">${lv.employeeName}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Role</span><span>${lv.role}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Type</span><span>${lv.type}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">From → To</span><span>${lv.from} → ${lv.to}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Days</span><span>${lv.days}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Status</span>${EcoComponents.badge(lv.status)}</div>
        <div class="p-3 rounded-xl bg-amber-50"><span class="text-slate-500">Reason:</span> ${lv.reason}</div>
        ${lv.decidedBy?`<p class="text-xs text-slate-400">Decided by ${lv.decidedBy}</p>`:''}
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Close</button>
        ${(canDecide && lv.status==='pending')?`
        <button type="button" id="m-lv-no" class="px-4 py-2 text-sm rounded-lg border border-red-200 text-red-600">Reject</button>
        <button type="button" id="m-lv-ok" class="px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white font-medium">Approve</button>`:''}`,
      onOpen: (root) => {
        root.querySelector('#m-lv-ok')?.addEventListener('click', () => {
          lv.status = 'approved';
          lv.decidedBy = Auth.currentUser()?.name || 'Owner';
          const emp = FactoryData.employees.find(e => e.id === lv.employeeId);
          if (emp) emp.status = 'leave';
          Modal.close();
          EcoUtils.toast('Leave approved for ' + lv.employeeName, 'success');
          EcoRouter.navigate('leaves');
        });
        root.querySelector('#m-lv-no')?.addEventListener('click', () => {
          lv.status = 'rejected';
          lv.decidedBy = Auth.currentUser()?.name || 'Owner';
          Modal.close();
          EcoUtils.toast('Leave rejected', 'warning');
          EcoRouter.navigate('leaves');
        });
      }
    });
  },

  openNewLeave() {
    const user = Auth.currentUser();
    Modal.open({
      title: 'Request Leave',
      bodyHtml: `<div class="space-y-3 text-sm">
        <div>
          <label class="block font-medium mb-1">Type</label>
          <select id="m-nl-type" class="w-full px-3 py-2 border border-amber-200 rounded-xl">
            <option>Annual Leave</option><option>Sick Leave</option><option>Personal</option>
          </select>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div><label class="block font-medium mb-1">From</label>
          <input type="date" id="m-nl-from" class="w-full px-3 py-2 border border-amber-200 rounded-xl" value="2026-12-30"/></div>
          <div><label class="block font-medium mb-1">To</label>
          <input type="date" id="m-nl-to" class="w-full px-3 py-2 border border-amber-200 rounded-xl" value="2026-12-31"/></div>
        </div>
        <div><label class="block font-medium mb-1">Reason</label>
        <textarea id="m-nl-reason" rows="2" class="w-full px-3 py-2 border border-amber-200 rounded-xl" placeholder="Why do you need leave?"></textarea></div>
        <p class="text-xs text-slate-400">Request will be sent to Shop Owner / Admin for approval.</p>
      </div>`,
      footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200" data-close="1">Cancel</button>
        <button type="button" id="m-nl-go" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Submit Request</button>`,
      onOpen: (root) => {
        root.querySelector('#m-nl-go')?.addEventListener('click', () => {
          const type = root.querySelector('#m-nl-type')?.value;
          const from = root.querySelector('#m-nl-from')?.value;
          const to = root.querySelector('#m-nl-to')?.value;
          const reason = (root.querySelector('#m-nl-reason')?.value || '').trim() || 'No reason given';
          if (!from || !to) { EcoUtils.toast('Select dates', 'warning'); return; }
          const id = 'LV-' + String(100 + FactoryData.leaveRequests.length).padStart(2,'0');
          FactoryData.leaveRequests.unshift({
            id, employeeId: user?.id || 'E-xx', employeeName: user?.name || 'Employee',
            role: Auth.roleLabels[Auth.role()] || 'Staff', type, from, to,
            days: Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 86400000) + 1),
            reason, status: 'pending', requestedAt: new Date().toISOString()
          });
          Modal.close();
          EcoUtils.toast('Leave request ' + id + ' submitted for owner approval', 'success');
          EcoRouter.navigate('leaves');
        });
      }
    });
  },

  /* ===== PAGE RENDERERS ===== */
  pages: {
    dashboard() {
      const role = Auth.role();
      const k = FactoryData.kpis;
      if (role === 'customer') {
        const mine = FactoryData.orders.filter(o => o.customerId === Auth.currentUser()?.customerId || o.customer.includes('Maison'));
        return `<div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-cocoa-600 to-cocoa-800 text-white">
          <h3 class="text-xl font-bold">Welcome, ${Auth.currentUser()?.name || 'Customer'}</h3>
          <p class="text-cocoa-100 text-sm mt-1">Browse our catalog and track your orders.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          ${EcoComponents.metricCard({ title: 'Your Orders', value: mine.length || 2, unit: '', icon: 'shopping-cart', accent: 'cocoa' })}
          ${EcoComponents.metricCard({ title: 'Products', value: (FactoryData.products||[]).length, unit: '', icon: 'shopping-bag', accent: 'amber' })}
          ${EcoComponents.metricCard({ title: 'Cart Items', value: Cart.count(), unit: '', icon: 'package', accent: 'sky' })}
        </div>
        <button type="button" id="dash-go-catalog" class="px-5 py-3 rounded-xl bg-cocoa-600 text-white font-medium hover:bg-cocoa-700">Browse Product Catalog</button>`;
      }
      if (role === 'delivery') {
        const mine = FactoryData.deliveries.filter(d => d.status !== 'delivered');
        return `<div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-sky-600 to-sky-800 text-white">
          <h3 class="text-xl font-bold">Delivery Dashboard</h3>
          <p class="text-sky-100 text-sm mt-1">${mine.length} active shipments</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          ${EcoComponents.metricCard({ title: 'Active', value: mine.length, unit: '', icon: 'truck', accent: 'sky' })}
          ${EcoComponents.metricCard({ title: 'Pending', value: FactoryData.deliveries.filter(d=>d.status==='pending').length, unit: '', icon: 'clock', accent: 'amber' })}
          ${EcoComponents.metricCard({ title: 'Drivers Free', value: FactoryData.drivers.filter(d=>d.status==='available').length, unit: '', icon: 'user', accent: 'emerald' })}
        </div>
        <button type="button" id="dash-go-delivery" class="px-5 py-3 rounded-xl bg-cocoa-600 text-white font-medium">Open Delivery Board</button>`;
      }
      if (role === 'operator') {
        return `<div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-800 text-white">
          <h3 class="text-xl font-bold">Operator Floor</h3>
          <p class="text-emerald-100 text-sm mt-1">Production & quality focus</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          ${EcoComponents.metricCard({ title: 'Lines Running', value: FactoryData.lines.filter(l=>l.status==='running').length, unit: '/6', icon: 'play', accent: 'emerald' })}
          ${EcoComponents.metricCard({ title: 'OEE', value: k.oee.value, unit: '%', icon: 'gauge', accent: 'cocoa' })}
          ${EcoComponents.metricCard({ title: 'QC Review', value: FactoryData.qualityChecks.filter(q=>q.status==='review').length, unit: '', icon: 'shield-check', accent: 'amber' })}
        </div>`;
      }
      if (role === 'owner') {
        return `<div class="mb-6 p-5 rounded-2xl bg-gradient-to-r from-amber-500 to-cocoa-700 text-white">
          <h3 class="text-xl font-bold">Shop Owner Desk</h3>
          <p class="text-amber-100 text-sm mt-1">Orders, customers & leave approvals</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          ${EcoComponents.metricCard({ title: 'Orders', value: FactoryData.orders.length, unit: '', icon: 'shopping-cart', accent: 'cocoa' })}
          ${EcoComponents.metricCard({ title: 'Customers', value: FactoryData.customers.length, unit: '', icon: 'building-2', accent: 'sky' })}
          ${EcoComponents.metricCard({ title: 'Pending Leaves', value: FactoryData.leaveRequests.filter(l=>l.status==='pending').length, unit: '', icon: 'calendar-off', accent: 'amber' })}
        </div>
        <button type="button" id="dash-go-leaves" class="px-5 py-3 rounded-xl bg-cocoa-600 text-white font-medium">Review Leave Requests</button>`;
      }
      // admin default
      return `
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          ${EcoComponents.metricCard({ title: 'Daily Output', value: k.dailyOutput.value, unit: 'kg', change: k.dailyOutput.change, icon: 'scale', accent: 'cocoa' })}
          ${EcoComponents.metricCard({ title: 'Quality', value: k.qualityScore.value, unit: '%', change: k.qualityScore.change, icon: 'shield-check', accent: 'emerald' })}
          ${EcoComponents.metricCard({ title: 'Orders', value: k.activeOrders.value, unit: '', icon: 'shopping-cart', accent: 'sky' })}
          ${EcoComponents.metricCard({ title: 'OEE', value: k.oee.value, unit: '%', change: k.oee.change, icon: 'gauge', accent: 'violet' })}
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div class="xl:col-span-2 bg-white rounded-2xl border border-amber-100 p-5 shadow-sm">
            ${EcoComponents.sectionHeader('Weekly Production')}
            <div class="chart-container"><canvas id="chart-prod"></canvas></div>
          </div>
          <div class="bg-white rounded-2xl border border-amber-100 p-5 shadow-sm">
            ${EcoComponents.sectionHeader('Activity')}
            <div class="max-h-72 overflow-y-auto">${FactoryData.activity.map(a => EcoComponents.activityItem(a)).join('')}</div>
          </div>
        </div>`;
    },

    production() {
      return `<div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">Line</th><th class="px-4 py-3">Product</th><th class="px-4 py-3">Status</th>
          <th class="px-4 py-3 text-right">Output</th><th class="px-4 py-3 text-right">OEE</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.lines.map(l => `<tr class="hover:bg-amber-50/50">
          <td class="px-4 py-3 text-sm font-medium">${l.name}</td>
          <td class="px-4 py-3 text-sm text-slate-500">${l.product}</td>
          <td class="px-4 py-3 text-sm">${EcoComponents.badge(l.status)}</td>
          <td class="px-4 py-3 text-sm text-right">${l.output}/${l.target}</td>
          <td class="px-4 py-3 text-sm text-right">${l.oee}%</td>
          <td class="px-4 py-3"><button type="button" class="btn-line px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${l.id}">Open</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    inventory() {
      return `<div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">Item</th><th class="px-4 py-3">Category</th><th class="px-4 py-3 text-right">Stock</th>
          <th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.inventory.map(i => `<tr class="hover:bg-amber-50/50">
          <td class="px-4 py-3 text-sm font-medium">${i.name}</td>
          <td class="px-4 py-3 text-sm text-slate-500">${i.category}</td>
          <td class="px-4 py-3 text-sm text-right">${EcoUtils.formatNumber(i.stock)} ${i.unit}</td>
          <td class="px-4 py-3 text-sm">${EcoComponents.badge(i.status)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-reorder px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${i.id}">Reorder</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    recipes() {
      return `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        ${FactoryData.recipes.map(r => `<div class="bg-white rounded-2xl border border-amber-100 p-5 shadow-sm">
          <div class="flex justify-between mb-2"><h4 class="font-semibold">${r.name}</h4>${EcoComponents.badge(r.status)}</div>
          <p class="text-xs text-slate-500 mb-3">${r.type} · ${r.batchSize} kg · ${r.time}h</p>
          <button type="button" class="btn-recipe w-full py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium" data-id="${r.id}">Open & Run</button>
        </div>`).join('')}
      </div>`;
    },

    catalog() {
      const fb = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23c87d35' width='400' height='300'/%3E%3Ctext x='200' y='155' text-anchor='middle' fill='white' font-size='20'%3ECocoaForge%3C/text%3E%3C/svg%3E";
      const products = FactoryData.products || [];
      return `<div class="mb-4 flex justify-between items-center">
        <p class="text-sm text-slate-500">${products.length} products with images</p>
        <button type="button" id="open-cart-page" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white">View Cart (${Cart.count()})</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        ${products.map(p => `<div class="product-card bg-white rounded-2xl border border-amber-100 overflow-hidden shadow-sm" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.src='${fb}'"/>
          <div class="p-4">
            <h4 class="font-semibold text-sm mb-1">${p.name}</h4>
            <p class="text-xs text-slate-500 mb-3 line-clamp-2">${p.desc}</p>
            <div class="flex justify-between items-center">
              <span class="font-bold text-cocoa-700">€${p.price.toFixed(2)}</span>
              <button type="button" class="btn-add-cart text-xs px-3 py-1.5 rounded-lg bg-cocoa-600 text-white" data-id="${p.id}">Add</button>
            </div>
          </div>
        </div>`).join('')}
      </div>`;
    },

    quality() {
      return `<div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">ID</th><th class="px-4 py-3">Batch</th><th class="px-4 py-3">Product</th>
          <th class="px-4 py-3 text-right">Score</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.qualityChecks.map(q => `<tr>
          <td class="px-4 py-3 text-sm font-medium">${q.id}</td><td class="px-4 py-3 text-sm">${q.batch}</td>
          <td class="px-4 py-3 text-sm text-slate-500">${q.product}</td><td class="px-4 py-3 text-sm text-right">${q.score}</td>
          <td class="px-4 py-3 text-sm">${EcoComponents.badge(q.status)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-qc px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${q.id}">Open Report</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    orders() {
      const role = Auth.role();
      let orders = FactoryData.orders.slice();
      if (role === 'customer') {
        const cid = Auth.currentUser()?.customerId;
        const name = Auth.currentUser()?.name || '';
        orders = orders.filter(o => o.customerId === cid || o.customer.includes('Maison') || o.customer.includes(name.split(' ').pop() || '___'));
        if (!orders.length) orders = FactoryData.orders.filter(o => o.customerId === 'CUS-02');
      }
      const canChange = Auth.can('changeOrderStatus');
      return `<div class="mb-3 text-sm text-slate-500">${role === 'customer' ? 'Your orders – track status only' : canChange ? 'Process orders and assign delivery' : 'Orders overview'}</div>
      <div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">Order</th><th class="px-4 py-3">Customer</th><th class="px-4 py-3 text-right">Value</th>
          <th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${orders.map(o => `<tr>
          <td class="px-4 py-3 text-sm font-medium">${o.id}</td><td class="px-4 py-3 text-sm">${o.customer}</td>
          <td class="px-4 py-3 text-sm text-right">€${EcoUtils.formatNumber(o.value)}</td>
          <td class="px-4 py-3 text-sm">${EcoComponents.badge(o.status)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-order px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${o.id}">${role==='customer'?'Track':'Manage'}</button></td>
        </tr>`).join('') || '<tr><td colspan="5" class="px-4 py-8 text-center text-slate-400 text-sm">No orders</td></tr>'}
        </tbody></table></div>`;
    },

    customers() {
      return `<div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">Customer</th><th class="px-4 py-3">Contact</th><th class="px-4 py-3">Tier</th>
          <th class="px-4 py-3 text-right">Spend</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.customers.map(c => `<tr>
          <td class="px-4 py-3 text-sm font-medium">${c.name}</td>
          <td class="px-4 py-3 text-sm">${c.contact}<div class="text-xs text-slate-400">${c.email}</div></td>
          <td class="px-4 py-3"><span class="badge badge-cocoa">${c.tier}</span></td>
          <td class="px-4 py-3 text-sm text-right">€${EcoUtils.formatNumber(c.totalSpend)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-customer px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${c.id}">Open / Contact</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    delivery() {
      const role = Auth.role();
      const user = Auth.currentUser();
      let deliveries = FactoryData.deliveries.slice();
      if (role === 'delivery') {
        const myName = user.driverName || user.name;
        deliveries = deliveries.filter(d => d.driver === myName || d.driverId === user.driverId);
      }
      const showDrivers = Auth.can('assignDelivery');
      return `<div class="mb-3 text-sm text-slate-500">${role === 'delivery' ? 'Your assigned jobs only – start run and mark delivered' : 'Assign drivers and track all shipments'}</div>
      <div class="grid grid-cols-1 ${showDrivers ? 'lg:grid-cols-3' : ''} gap-6">
        <div class="${showDrivers ? 'lg:col-span-2' : ''} table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
          <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
            <th class="px-4 py-3">Delivery</th><th class="px-4 py-3">Customer</th><th class="px-4 py-3">Driver</th>
            <th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
          </tr></thead><tbody class="divide-y divide-amber-50">
          ${deliveries.length ? deliveries.map(d => `<tr>
            <td class="px-4 py-3 text-sm font-medium">${d.id}<div class="text-xs text-slate-400">${d.orderId}</div></td>
            <td class="px-4 py-3 text-sm">${d.customer}</td>
            <td class="px-4 py-3 text-sm">${d.driver}</td>
            <td class="px-4 py-3 text-sm">${EcoComponents.badge(d.status)}</td>
            <td class="px-4 py-3"><button type="button" class="btn-delivery px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${d.id}">${role==='delivery'?'Update job':'Open'}</button></td>
          </tr>`).join('') : '<tr><td colspan="5" class="px-4 py-10 text-center text-slate-400 text-sm">No jobs assigned to you yet. Owner will assign deliveries here.</td></tr>'}
          </tbody></table>
        </div>
        ${showDrivers ? `<div class="space-y-3">
          <h3 class="font-semibold">Drivers – assign jobs</h3>
          ${FactoryData.drivers.map(dr => `<div class="bg-white rounded-xl border border-amber-100 p-4">
            <div class="flex justify-between mb-1"><span class="font-medium text-sm">${dr.name}</span>${EcoComponents.badge(dr.status==='available'?'active':'processing')}</div>
            <p class="text-xs text-slate-500 mb-2">${dr.vehicle} · ${dr.phone}</p>
            <button type="button" class="btn-driver w-full text-xs py-1.5 rounded-lg border border-amber-200 hover:bg-amber-50" data-id="${dr.id}">Assign Job</button>
          </div>`).join('')}
        </div>` : ''}
      </div>`;
    },

    employees() {
      return `<div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">Name</th><th class="px-4 py-3">Role</th><th class="px-4 py-3">Shift</th>
          <th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.employees.map(e => `<tr>
          <td class="px-4 py-3 text-sm font-medium">${e.name}</td><td class="px-4 py-3 text-sm text-slate-500">${e.role}</td>
          <td class="px-4 py-3 text-sm">${e.shift}</td><td class="px-4 py-3 text-sm">${EcoComponents.badge(e.status)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-emp px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${e.id}">Open</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    leaves() {
      const canApprove = Auth.role() === 'admin' || Auth.role() === 'owner';
      return `<div class="mb-4 flex justify-between items-center flex-wrap gap-2">
        <p class="text-sm text-slate-500">${canApprove ? 'Approve or reject employee leave requests' : 'Submit leave requests for owner approval'}</p>
        <button type="button" id="btn-new-leave" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white font-medium">Request Leave</button>
      </div>
      <div class="table-wrap bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
        <table class="data-table w-full text-left"><thead><tr class="border-b border-amber-100 text-xs uppercase text-slate-500">
          <th class="px-4 py-3">ID</th><th class="px-4 py-3">Employee</th><th class="px-4 py-3">Type</th>
          <th class="px-4 py-3">Dates</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Action</th>
        </tr></thead><tbody class="divide-y divide-amber-50">
        ${FactoryData.leaveRequests.map(lv => `<tr>
          <td class="px-4 py-3 text-sm font-medium">${lv.id}</td>
          <td class="px-4 py-3 text-sm">${lv.employeeName}<div class="text-xs text-slate-400">${lv.role}</div></td>
          <td class="px-4 py-3 text-sm">${lv.type}</td>
          <td class="px-4 py-3 text-sm">${lv.from} → ${lv.to}</td>
          <td class="px-4 py-3 text-sm">${EcoComponents.badge(lv.status)}</td>
          <td class="px-4 py-3"><button type="button" class="btn-leave px-3 py-1.5 text-xs rounded-lg bg-cocoa-600 text-white" data-id="${lv.id}">Open</button></td>
        </tr>`).join('')}
        </tbody></table></div>`;
    },

    settings() {
      const user = Auth.currentUser() || {};
      return `<div class="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm mb-6 max-w-xl">
        <h4 class="font-semibold mb-4">Account</h4>
        <div class="space-y-3 text-sm">
          <div class="flex justify-between"><span class="text-slate-500">Name</span><span class="font-medium">${user.name||'—'}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Email</span><span class="font-medium">${user.email||'—'}</span></div>
          <div class="flex justify-between"><span class="text-slate-500">Role</span><span class="font-medium">${Auth.roleLabels[user.role]||user.role}</span></div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-amber-100 p-6 shadow-sm mb-6 max-w-xl">
        <button type="button" id="settings-theme" class="px-4 py-2 text-sm rounded-lg border border-amber-200 hover:bg-amber-50">Toggle Dark Mode</button>
      </div>
      <button type="button" id="settings-logout" class="px-5 py-2.5 text-sm font-medium bg-red-600 text-white rounded-lg">Sign Out</button>`;
    }
  },

  setup: {
    dashboard() {
      if (document.getElementById('chart-prod') && window.EcoCharts) EcoCharts.productionTrend('chart-prod', FactoryData.productionTrend);
      document.getElementById('dash-go-catalog')?.addEventListener('click', () => { location.hash = '#catalog'; });
      document.getElementById('dash-go-delivery')?.addEventListener('click', () => { location.hash = '#delivery'; });
      document.getElementById('dash-go-leaves')?.addEventListener('click', () => { location.hash = '#leaves'; });
    },
    production() {
      document.querySelectorAll('.btn-line').forEach(b => b.addEventListener('click', () => EcoRouter.openLineDetail(b.dataset.id)));
    },
    inventory() {
      document.querySelectorAll('.btn-reorder').forEach(b => b.addEventListener('click', () => EcoRouter.openReorder(b.dataset.id)));
    },
    recipes() {
      document.querySelectorAll('.btn-recipe').forEach(b => b.addEventListener('click', () => EcoRouter.openRecipe(b.dataset.id)));
    },
    catalog() {
      document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.btn-add-cart')) return;
          EcoRouter.openProduct(card.dataset.id);
        });
      });
      document.querySelectorAll('.btn-add-cart').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = (FactoryData.products || []).find(x => x.id === b.dataset.id);
        if (p) Cart.add(p, 1);
      }));
      document.getElementById('open-cart-page')?.addEventListener('click', () => Cart.openCartModal());
    },
    quality() {
      document.querySelectorAll('.btn-qc').forEach(b => b.addEventListener('click', () => EcoRouter.openQC(b.dataset.id)));
    },
    orders() {
      document.querySelectorAll('.btn-order').forEach(b => b.addEventListener('click', () => EcoRouter.openOrder(b.dataset.id)));
    },
    customers() {
      document.querySelectorAll('.btn-customer').forEach(b => b.addEventListener('click', () => EcoRouter.openCustomer(b.dataset.id)));
    },
    delivery() {
      document.querySelectorAll('.btn-delivery').forEach(b => b.addEventListener('click', () => EcoRouter.openDelivery(b.dataset.id)));
      document.querySelectorAll('.btn-driver').forEach(b => b.addEventListener('click', () => EcoRouter.openDriver(b.dataset.id)));
    },
    employees() {
      document.querySelectorAll('.btn-emp').forEach(b => b.addEventListener('click', () => EcoRouter.openEmployee(b.dataset.id)));
    },
    leaves() {
      document.querySelectorAll('.btn-leave').forEach(b => b.addEventListener('click', () => EcoRouter.openLeave(b.dataset.id)));
      document.getElementById('btn-new-leave')?.addEventListener('click', () => EcoRouter.openNewLeave());
    },
    settings() {
      document.getElementById('settings-theme')?.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        EcoUtils.toast('Theme updated', 'success');
      });
      document.getElementById('settings-logout')?.addEventListener('click', () => {
        Auth.logout(); if (typeof showLogin === 'function') showLogin();
        EcoUtils.toast('Signed out', 'info');
      });
    }
  }
};
window.EcoRouter = EcoRouter;
