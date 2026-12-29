/**
 * CocoaForge Auth – strict role permissions
 *
 * admin    → full system
 * owner    → orders, customers, assign delivery, leaves, catalog/inventory view
 * operator → production floor: lines, inventory, recipes, quality
 * customer → catalog order + track own orders only (no status change)
 * delivery → only assigned jobs; mark out-for-delivery / delivered
 */
const Auth = {
  USERS_KEY: 'cocoaforge_users_v3',
  SESSION_KEY: 'cocoaforge_session_v3',

  defaultUsers: [
    { id: 'u1', email: 'admin@cocoaforge.com', password: 'chocolate123', name: 'Admin User', role: 'admin', avatar: 'AD' },
    { id: 'u2', email: 'operator@cocoaforge.com', password: 'cocoa2024', name: 'Anna Rossi', role: 'operator', avatar: 'OP' },
    { id: 'u3', email: 'owner@cocoaforge.com', password: 'owner2024', name: 'Shop Owner', role: 'owner', avatar: 'SO' },
    { id: 'u4', email: 'customer@cocoaforge.com', password: 'customer1', name: 'Claire Dubois', role: 'customer', avatar: 'CU', customerId: 'CUS-02' },
    { id: 'u5', email: 'delivery@cocoaforge.com', password: 'deliver99', name: 'Marco Rossi', role: 'delivery', avatar: 'DL', driverId: 'DRV-01', driverName: 'Marco Rossi' }
  ],

  rolePages: {
    admin:    ['dashboard', 'production', 'inventory', 'recipes', 'catalog', 'quality', 'orders', 'customers', 'delivery', 'employees', 'leaves', 'settings'],
    owner:    ['dashboard', 'orders', 'customers', 'delivery', 'catalog', 'inventory', 'leaves', 'settings'],
    operator: ['dashboard', 'production', 'inventory', 'recipes', 'quality', 'settings'],
    customer: ['dashboard', 'catalog', 'orders', 'settings'],
    delivery: ['dashboard', 'delivery', 'settings']
  },

  roleLabels: {
    admin: 'Administrator',
    owner: 'Shop Owner',
    operator: 'Operator',
    customer: 'Customer',
    delivery: 'Delivery Person'
  },

  // Fine-grained action permissions
  can(action) {
    const r = this.role();
    const map = {
      changeOrderStatus: ['admin', 'owner'],
      processOrder: ['admin', 'owner'],
      assignDelivery: ['admin', 'owner'],
      markDelivered: ['admin', 'delivery'],
      markOutForDelivery: ['admin', 'delivery'],
      manageProduction: ['admin', 'operator'],
      manageInventory: ['admin', 'operator', 'owner'],
      manageRecipes: ['admin', 'operator'],
      manageQuality: ['admin', 'operator'],
      contactCustomer: ['admin', 'owner'],
      approveLeave: ['admin', 'owner'],
      requestLeave: ['admin', 'operator', 'owner'],
      placeOrder: ['admin', 'owner', 'customer'],
      viewAllOrders: ['admin', 'owner'],
      viewOwnOrders: ['customer'],
      viewAllDeliveries: ['admin', 'owner'],
      viewAssignedDeliveries: ['delivery']
    };
    return (map[action] || []).includes(r);
  },

  init() {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(this.defaultUsers));
  },

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]'); }
    catch { return [...this.defaultUsers]; }
  },
  saveUsers(users) { localStorage.setItem(this.USERS_KEY, JSON.stringify(users)); },

  getSession() {
    try {
      const raw = localStorage.getItem(this.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },
  setSession(user) {
    const session = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatar: user.avatar || (user.name || 'U').slice(0, 2).toUpperCase(),
      customerId: user.customerId || null,
      driverId: user.driverId || null,
      driverName: user.driverName || user.name,
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    return session;
  },
  clearSession() { localStorage.removeItem(this.SESSION_KEY); },
  isLoggedIn() { return !!this.getSession(); },
  currentUser() { return this.getSession(); },
  role() { return (this.getSession() || {}).role || 'admin'; },
  canAccess(page) {
    return (this.rolePages[this.role()] || []).includes(page);
  },
  allowedPages() {
    return this.rolePages[this.role()] || this.rolePages.admin;
  },
  login(email, password) {
    // Always use defaultUsers for demo reliability
    this.init();
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === String(email).toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: 'Invalid email or password' };
    return { ok: true, user: this.setSession(user) };
  },
  register(name, email, password) {
    if (!name || !email || !password) return { ok: false, error: 'All fields are required' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters' };
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'Email already registered' };
    }
    const newUser = {
      id: 'u' + Date.now(), email: email.trim(), password,
      name: name.trim(), role: 'customer',
      avatar: name.trim().slice(0, 2).toUpperCase()
    };
    users.push(newUser);
    this.saveUsers(users);
    return { ok: true, user: this.setSession(newUser) };
  },
  logout() { this.clearSession(); }
};
window.Auth = Auth;
