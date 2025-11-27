
document.addEventListener('DOMContentLoaded', function() {
  if (!AuthManager.isAuthenticated()) {
    showToast('Debes iniciar sesión para acceder a tu perfil', 'error');
    setTimeout(() => {
      goTo('pages/cliente/login.html');
    }, 1000);
    return;
  }

  loadUserProfile();
});

function loadUserProfile() {
  const user = AuthManager.getCurrentUser();
  
  if (!user) {
    goTo('pages/cliente/login.html');
    return;
  }

  const welcomeTitle = document.getElementById('welcome-title');
  const userEmail = document.getElementById('user-email');
  const userRole = document.getElementById('user-role');
  
  const firstName = user.firstName || 'Usuario';
  const role = AuthManager.getUserRole() || 'cliente';
  const roleDisplay = {
    'cliente': 'Cliente',
    'admin': 'Administrador',
    'otro': 'Empleado'
  };
  
  welcomeTitle.textContent = `¡Hola, ${firstName}!`;
  userEmail.textContent = user.email || '';
  
  // Mostrar rol si existe el elemento
  if (userRole) {
    userRole.textContent = `Rol: ${roleDisplay[role] || role}`;
  }
}

function logout() {
  if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
    AuthManager.logout();
  }
}

