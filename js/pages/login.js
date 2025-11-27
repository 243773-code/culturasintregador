
document.addEventListener('DOMContentLoaded', function() {
  if (AuthManager.isAuthenticated()) {
    const role = AuthManager.getUserRole();
    if (role === AuthManager.ROLES.ADMIN) {
      goTo('pages/admin/admin.html');
    } else if (role === AuthManager.ROLES.OTRO) {
      goTo('pages/empleado/index.html');
    } else {
      goTo('index.html');
    }
    return;
  }

  const loginForm = document.getElementById('login-form');
  
  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
      showToast('Por favor completa todos los campos', 'error');
      return;
    }
    
    if (!isValidEmail(email)) {
      showToast('Email inválido', 'error');
      return;
    }
    
    const success = await AuthManager.login(email, password);
    
    if (success) {
      // Redirigir según el rol del usuario
      const user = AuthManager.getCurrentUser();
      const role = user?.role || AuthManager.ROLES.CLIENTE;
      
      setTimeout(() => {
        if (role === AuthManager.ROLES.ADMIN) {
          goTo('pages/admin/admin.html');
        } else if (role === AuthManager.ROLES.OTRO) {
          goTo('pages/empleado/index.html');
        } else {
          // Cliente - redirigir al inicio (ya que no hay perfil.html)
          goTo('index.html');
        }
      }, 500);
    }
  });
  
  document.getElementById('login-password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      loginForm.dispatchEvent(new Event('submit'));
    }
  });
});

