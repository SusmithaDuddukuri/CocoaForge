/**
 * CocoaForge App Bootstrap + role-based navigation
 */
const NAV_ITEMS = [
  { page: 'dashboard',  label: 'Dashboard',        icon: 'layout-dashboard' },
  { page: 'production', label: 'Production',       icon: 'factory' },
  { page: 'inventory',  label: 'Inventory',        icon: 'package' },
  { page: 'recipes',    label: 'Recipes',          icon: 'book-open' },
  { page: 'catalog',    label: 'Product Catalog',  icon: 'shopping-bag' },
  { page: 'quality',    label: 'Quality Control',  icon: 'shield-check' },
  { page: 'orders',     label: 'Orders',           icon: 'shopping-cart' },
  { page: 'customers',  label: 'Customers',        icon: 'building-2' },
  { page: 'delivery',   label: 'Delivery',         icon: 'truck' },
  { page: 'employees',  label: 'Employees',        icon: 'users' },
  { page: 'leaves',     label: 'Leave Requests',   icon: 'calendar-off' },
  { page: 'settings',   label: 'Settings',         icon: 'settings' }
];

function buildNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  const allowed = Auth.allowedPages();
  nav.innerHTML = NAV_ITEMS.filter(n => allowed.includes(n.page)).map(n => `
    <a href="#${n.page}" data-page="${n.page}" class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-amber-50">
      <i data-lucide="${n.icon}" class="w-5 h-5"></i> ${n.label}
    </a>`).join('');
  if (window.lucide) lucide.createIcons({ nodes: [nav] });
}

function showLogin() {
  document.getElementById('login-screen')?.classList.remove('hidden');
  document.getElementById('app-shell')?.classList.add('hidden');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}

function showApp() {
  document.getElementById('login-screen')?.classList.add('hidden');
  document.getElementById('app-shell')?.classList.remove('hidden');
  const user = Auth.currentUser();
  if (user) {
    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-role').textContent = Auth.roleLabels[user.role] || user.role;
    document.getElementById('user-avatar').textContent = user.avatar || 'U';
    const rl = document.getElementById('role-label');
    if (rl) rl.textContent = Auth.roleLabels[user.role] || 'Factory OS';
  }
  buildNav();
  Cart.load();
  // Reset nav binding so new links work
  EcoRouter._navBound = false;
  EcoRouter.init();
  if (window.lucide) lucide.createIcons();
}

(function () {
  'use strict';
  let isRegister = false;

  function bindAuth() {
    const form = document.getElementById('auth-form');
    const toggle = document.getElementById('auth-toggle');
    const nameField = document.getElementById('name-field');
    const title = document.getElementById('auth-title');
    const submit = document.getElementById('auth-submit');
    const toggleText = document.getElementById('auth-toggle-text');
    const errorEl = document.getElementById('auth-error');

    toggle?.addEventListener('click', () => {
      isRegister = !isRegister;
      nameField?.classList.toggle('hidden', !isRegister);
      if (title) title.textContent = isRegister ? 'Create an account' : 'Sign in';
      if (submit) submit.textContent = isRegister ? 'Sign Up' : 'Sign In';
      if (toggleText) toggleText.textContent = isRegister ? 'Already have an account?' : "Don't have an account?";
      if (toggle) toggle.textContent = isRegister ? 'Sign in' : 'Sign up';
      errorEl?.classList.add('hidden');
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      errorEl?.classList.add('hidden');
      const email = document.getElementById('auth-email')?.value.trim() || '';
      const password = document.getElementById('auth-password')?.value || '';
      const name = document.getElementById('auth-name')?.value.trim() || '';
      const result = isRegister ? Auth.register(name, email, password) : Auth.login(email, password);
      if (result.ok) {
        EcoUtils.toast(isRegister ? 'Welcome! Account created.' : 'Welcome back, ' + result.user.name, 'success');
        showApp();
      } else if (errorEl) {
        errorEl.textContent = result.error;
        errorEl.classList.remove('hidden');
      }
    });
  }

  function bindGlobal() {
    document.getElementById('menu-btn')?.addEventListener('click', () => EcoRouter.openSidebar());
    document.getElementById('overlay')?.addEventListener('click', () => EcoRouter.closeSidebar());
    document.getElementById('logout-btn')?.addEventListener('click', () => {
      Auth.logout(); showLogin(); EcoUtils.toast('Signed out', 'info');
    });
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      const icon = document.querySelector('#theme-toggle i');
      if (icon) {
        icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
        if (window.lucide) lucide.createIcons({ nodes: [icon.parentElement] });
      }
    });
    document.getElementById('notify-btn')?.addEventListener('click', () => EcoRouter.openNotifications());
    document.getElementById('cart-btn')?.addEventListener('click', () => Cart.openCartModal());
    document.getElementById('export-btn')?.addEventListener('click', () => {
      const page = EcoRouter.current || 'dashboard';
      const map = {
        inventory: FactoryData.inventory, orders: FactoryData.orders,
        quality: FactoryData.qualityChecks, employees: FactoryData.employees,
        customers: FactoryData.customers, delivery: FactoryData.deliveries,
        catalog: FactoryData.products, leaves: FactoryData.leaveRequests
      };
      const data = map[page] || FactoryData.lines;
      EcoUtils.download('cocoaforge-' + page + '.csv', EcoUtils.toCSV(data), 'text/csv');
      EcoUtils.toast('CSV exported', 'success');
    });
  }

  function boot() {
    Auth.init();
    Cart.load();
    bindAuth();
    bindGlobal();
    if (Auth.isLoggedIn()) showApp();
    else showLogin();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
