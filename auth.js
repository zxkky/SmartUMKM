// ── auth.js ── Sistem Autentikasi localStorage-only (TANPA JSON File)

const USERS_STORAGE_KEY = 'smartumkm_users';
const SESSION_STORAGE_KEY = 'smartumkm_current_user';

// ── Helper: Get semua users dari localStorage ──
function getAllUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  } catch (e) {
    console.error('Error reading users:', e);
    return [];
  }
}

// ── Helper: Simpan users ke localStorage ──
function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// ── Helper: Tampilkan alert custom ──
function showAlert(message, type = 'info') {
  const oldAlert = document.querySelector('.auth-alert');
  if (oldAlert) oldAlert.remove();
  
  const alertEl = document.createElement('div');
  alertEl.className = `auth-alert mb-5 p-[11px_14px] rounded-[10px] text-[13px] flex items-center gap-2 animate-slide-up ${
    type === 'error' 
      ? 'bg-danger/10 border border-danger/25 text-[#fca5a5]' 
      : 'bg-success/10 border border-success/25 text-[#6ee7b7]'
  }`;
  alertEl.innerHTML = `${type === 'error' ? '✕' : '✓'} ${message}`;
  
  const form = document.getElementById('login-form') || document.getElementById('register-form');
  if (form?.parentNode) {
    form.parentNode.insertBefore(alertEl, form);
    if (type === 'success') setTimeout(() => alertEl.remove(), 2500);
  } else {
    alert(message);
  }
}

// ── Helper: Reset tombol submit ──
function resetSubmitButton(formSelector = '#login-form') {
  const btn = document.querySelector(`${formSelector} button[type="submit"]`);
  if (btn) {
    btn.innerHTML = formSelector === '#login-form' ? 'Masuk →' : 'Buat Akun →';
    btn.disabled = false;
    btn.classList.remove('opacity-70', 'cursor-not-allowed');
  }
}

// ── 🚪 Login Handler ──
function handleLogin(e) {
  e.preventDefault();
  
  const email = document.getElementById('login-email')?.value.trim();
  const password = document.getElementById('login-pass')?.value;
  const btn = document.querySelector('#login-form button[type="submit"]');
  
  if (!email || !password) {
    showAlert('⚠️ Email dan password wajib diisi!', 'error');
    resetSubmitButton();
    return;
  }
  
  const users = getAllUsers();
  const user = users.find(u => 
    u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  
  if (user) {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ 
      id: user.id, name: user.name, email: user.email, business: user.business 
    }));
    
    showAlert('✅ Login berhasil! Mengalihkan...', 'success');
    btn.innerHTML = 'Memproses...';
    btn.disabled = true;
    btn.classList.add('opacity-70', 'cursor-not-allowed');
    
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
  } else {
    const emailExists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    showAlert(emailExists ? '❌ Password salah!' : '❌ Email belum terdaftar!', 'error');
    resetSubmitButton();
  }
}

// ── 📝 Register Handler ──
function handleRegister(e) {
  e.preventDefault();
  
  const name = document.getElementById('reg-name')?.value.trim();
  const email = document.getElementById('reg-email')?.value.trim();
  const password = document.getElementById('reg-pass')?.value;
  const business = document.getElementById('reg-biz')?.value || '-';
  
  if (!name || !email || !password) {
    showAlert('⚠️ Semua field wajib diisi!', 'error');
    return;
  }
  
  const password2 = document.getElementById('reg-pass2')?.value;
  if (password2 && password !== password2) {
    showAlert('❌ Password tidak cocok!', 'error');
    return;
  }
  
  if (password.length < 6) {
    showAlert('❌ Password minimal 6 karakter!', 'error');
    return;
  }
  
  const users = getAllUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    showAlert('❌ Email sudah terdaftar!', 'error');
    return;
  }
  
  const newUser = {
    id: Date.now(), name, email, password, business,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveUsers(users);
  
  // ❌ HAPUS: Auto-login (jangan simpan session)
  // localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ... }));
  
  // ✅ Ubah redirect ke login.html dengan parameter sukses
  showAlert('✅ Registrasi berhasil! Silakan login.');
  setTimeout(() => { 
    window.location.href = 'login.html?registered=1'; 
  }, 1500);
}

// ── 🚪 Logout Handler ──
function handleLogout() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  showAlert('👋 Anda telah logout!');
  setTimeout(() => { window.location.href = 'login.html'; }, 1500);
}

// ── 🔐 Cek Auth ──
function checkAuth() {
  const sessionRaw = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!sessionRaw) {
    const path = window.location.pathname;
    const isPublic = path.includes('login.html') || path.includes('register.html') || path.endsWith('/') || path === '/';
    if (!isPublic) {
      showAlert('🔐 Silakan login terlebih dahulu!', 'error');
      setTimeout(() => { window.location.href = 'login.html'; }, 1500);
    }
    return false;
  }
  return JSON.parse(sessionRaw);
}

// ── 👤 Display User Info ──
function displayUserInfo() {
  const sessionRaw = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!sessionRaw) return;
  const user = JSON.parse(sessionRaw);
  
  const mappings = [
    { id: 'user-name', value: user.name },
    { id: 'user-email', value: user.email },
    { id: 'user-business', value: user.business || '-' },
    { id: 'user-avatar', value: user.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'US' }
  ];
  
  mappings.forEach(({ id, value }) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  });
}

// ── 🔄 Clear All Data (Dev) ──
function clearAllData() {
  if (confirm('⚠️ Hapus SEMUA data user dan sesi login?')) {
    localStorage.removeItem(USERS_STORAGE_KEY);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    showAlert('✅ Semua data dihapus. Silakan register ulang.', 'success');
    setTimeout(() => { window.location.reload(); }, 1500);
  }
}

// ── 🚀 Init ──
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = loginForm.querySelector('button[type="submit"]');
      if (btn) { btn.innerHTML = 'Memproses...'; btn.disabled = true; btn.classList.add('opacity-70', 'cursor-not-allowed'); }
      handleLogin(e);
    });
  }
  
  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', (e) => { e.preventDefault(); handleRegister(e); });
  }
  
  const logoutLink = document.getElementById('logout-link') || document.querySelector('a[href="login.html"]');
  if (logoutLink) {
    logoutLink.addEventListener('click', (e) => { e.preventDefault(); handleLogout(); });
  }
  
  displayUserInfo();
  
  if (document.getElementById('login-email') && !document.getElementById('register-form')) {
    document.getElementById('login-email').focus();
  }
  if (document.getElementById('reg-name')) {
    document.getElementById('reg-name').focus();
  }
});
// ── Update Badge Count di Sidebar ──
function updateTransactionBadge() {
  const badge = document.getElementById('tx-badge');
  if (!badge) return;
  
  try {
    const stored = localStorage.getItem('smartumkm_transactions');
    const transactions = stored ? JSON.parse(stored) : [];
    const count = transactions.length;
    
    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  } catch (error) {
    console.error('Error updating badge:', error);
    badge.classList.add('hidden');
  }
}
// Expose for dev
window.SmartUMKM = { getAllUsers, saveUsers, handleLogin, handleRegister, handleLogout, checkAuth, displayUserInfo, clearAllData };