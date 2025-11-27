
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

  const registerForm = document.getElementById('register-form');
  
  registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const userData = {

      firstName: document.getElementById('register-firstname').value.trim(),
      lastName: document.getElementById('register-lastname').value.trim(),
      email: document.getElementById('register-email').value.trim(),
      phone: document.getElementById('register-phone').value.trim(),
      password: document.getElementById('register-password').value
    };
    
    await AuthManager.register(userData);
  });
});

