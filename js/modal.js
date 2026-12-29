/**
 * CocoaForge Modal System – real dialogs that open for every action
 */
const Modal = {
  root: null,

  ensure() {
    this.root = document.getElementById('modal-root');
    if (!this.root) {
      this.root = document.createElement('div');
      this.root.id = 'modal-root';
      document.body.appendChild(this.root);
    }
    return this.root;
  },

  open({ title, bodyHtml, footerHtml = '', wide = false, onOpen = null }) {
    const root = this.ensure();
    root.innerHTML = `
      <div class="modal-backdrop" data-close="1"></div>
      <div class="modal-panel ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 class="font-semibold text-lg text-cocoa-900">${title}</h3>
          <button type="button" class="p-2 rounded-lg hover:bg-amber-50 text-slate-500" data-close="1" aria-label="Close">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>`;
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    if (window.lucide) lucide.createIcons({ nodes: [root] });

    root.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', () => this.close());
    });
    // Escape key
    this._esc = (e) => { if (e.key === 'Escape') this.close(); };
    document.addEventListener('keydown', this._esc);

    if (typeof onOpen === 'function') onOpen(root);
  },

  close() {
    const root = this.ensure();
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '';
    if (this._esc) document.removeEventListener('keydown', this._esc);
  },

  confirm({ title, message, confirmLabel = 'Confirm', onConfirm }) {
    this.open({
      title,
      bodyHtml: `<p class="text-sm text-slate-600">${message}</p>`,
      footerHtml: `
        <button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200 hover:bg-amber-50" data-close="1">Cancel</button>
        <button type="button" id="modal-confirm-btn" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white hover:bg-cocoa-700">${confirmLabel}</button>`,
      onOpen: (root) => {
        root.querySelector('#modal-confirm-btn')?.addEventListener('click', () => {
          this.close();
          if (onConfirm) onConfirm();
        });
      }
    });
  }
};

window.Modal = Modal;

/** Simple in-memory cart for product ordering */
const Cart = {
  items: [],

  load() {
    this.items = EcoUtils.storage.get('cart', []) || [];
    this.updateBadge();
  },

  save() {
    EcoUtils.storage.set('cart', this.items);
    this.updateBadge();
  },

  add(product, qty = 1) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) existing.qty += qty;
    else this.items.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty });
    this.save();
    EcoUtils.toast(`Added ${product.name} to cart`, 'success');
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
  },

  setQty(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, qty);
    this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  total() {
    return this.items.reduce((s, i) => s + i.price * i.qty, 0);
  },

  count() {
    return this.items.reduce((s, i) => s + i.qty, 0);
  },

  updateBadge() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    const n = this.count();
    if (n > 0) {
      badge.textContent = String(n);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  },

  openCartModal() {
    if (!this.items.length) {
      Modal.open({
        title: 'Order Cart',
        bodyHtml: `<div class="text-center py-10 text-slate-500">
          <i data-lucide="shopping-cart" class="w-12 h-12 mx-auto mb-3 opacity-40"></i>
          <p class="text-sm">Your cart is empty.</p>
          <p class="text-xs mt-1">Go to <strong>Product Catalog</strong> to add items.</p>
        </div>`,
        footerHtml: `<button type="button" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white hover:bg-cocoa-700" data-close="1">Close</button>`,
        onOpen: (root) => { if (window.lucide) lucide.createIcons({ nodes: [root] }); }
      });
      return;
    }

    const rows = this.items.map(i => `
      <div class="flex gap-3 items-center py-3 border-b border-amber-50" data-cart-id="${i.id}">
        <img src="${i.image}" alt="${i.name}" class="w-14 h-14 rounded-lg object-cover bg-amber-100" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23c87d35%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22white%22 font-size=%2214%22%3ECF%3C/text%3E%3C/svg%3E'" />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium truncate">${i.name}</p>
          <p class="text-xs text-slate-500">€${i.price.toFixed(2)} each</p>
        </div>
        <input type="number" min="1" value="${i.qty}" class="cart-qty w-16 px-2 py-1 text-sm border border-amber-200 rounded-lg text-center" data-id="${i.id}" />
        <p class="text-sm font-semibold w-16 text-right">€${(i.price * i.qty).toFixed(2)}</p>
        <button type="button" class="cart-remove p-1.5 text-red-500 hover:bg-red-50 rounded-lg" data-id="${i.id}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
      </div>`).join('');

    Modal.open({
      title: 'Order Cart',
      wide: true,
      bodyHtml: `
        <div class="space-y-1">${rows}</div>
        <div class="mt-4 flex justify-between items-center pt-3 border-t border-amber-100">
          <span class="text-sm text-slate-500">${this.count()} item(s)</span>
          <span class="text-lg font-bold text-cocoa-800">Total: €${this.total().toFixed(2)}</span>
        </div>
        <div class="mt-4">
          <label class="block text-sm font-medium mb-1">Ship to customer</label>
          <select id="cart-customer" class="w-full px-3 py-2 text-sm border border-amber-200 rounded-xl bg-white">
            ${FactoryData.customers.map(c => `<option value="${c.id}">${c.name} (${c.city})</option>`).join('')}
          </select>
        </div>`,
      footerHtml: `
        <button type="button" class="px-4 py-2 text-sm rounded-lg border border-amber-200 hover:bg-amber-50" data-close="1">Continue shopping</button>
        <button type="button" id="cart-place-order" class="px-4 py-2 text-sm rounded-lg bg-cocoa-600 text-white hover:bg-cocoa-700 font-medium">Place Order</button>`,
      onOpen: (root) => {
        if (window.lucide) lucide.createIcons({ nodes: [root] });
        root.querySelectorAll('.cart-qty').forEach(inp => {
          inp.addEventListener('change', () => {
            Cart.setQty(inp.dataset.id, parseInt(inp.value, 10) || 1);
            Cart.openCartModal();
          });
        });
        root.querySelectorAll('.cart-remove').forEach(btn => {
          btn.addEventListener('click', () => {
            Cart.remove(btn.dataset.id);
            EcoUtils.toast('Item removed', 'info');
            Cart.openCartModal();
          });
        });
        root.querySelector('#cart-place-order')?.addEventListener('click', () => {
          const custId = root.querySelector('#cart-customer')?.value;
          const cust = FactoryData.customers.find(c => c.id === custId);
          const orderId = 'ORD-' + (9000 + Math.floor(Math.random() * 900));
          FactoryData.orders.unshift({
            id: orderId,
            customer: cust ? cust.name : 'Walk-in',
            customerId: custId || '',
            items: Cart.count(),
            qty: Cart.items.reduce((s, i) => s + i.qty * 10, 0),
            value: Math.round(Cart.total()),
            status: 'pending',
            due: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)
          });
          Cart.clear();
          Modal.close();
          EcoUtils.toast('Order ' + orderId + ' placed successfully!', 'success');
          if (EcoRouter.current === 'orders') EcoRouter.navigate('orders');
        });
      }
    });
  }
};

window.Cart = Cart;
