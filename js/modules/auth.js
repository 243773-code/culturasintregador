const AuthManager = {
  // Roles disponibles 
  ROLES: {
    CLIENTE: 'cliente',
    ADMIN: 'admin',
    OTRO: 'otro'
  },

  
  ROLE_MAP_BY_ID: {},


  mapApiRole(user) {
    if (!user) return this.ROLES.CLIENTE;
    // Preferir role/rol string si está presente
    const roleStr = (user.role || user.rol);
    if (roleStr && typeof roleStr === 'string') {
      const r = roleStr.toLowerCase();
      // Intentar casar con valores ya cargados en ROLES
      if (r.includes('admin')) return this.ROLES.ADMIN;
      if (r.includes('emple') || r.includes('empleado') || r.includes('otro')) return this.ROLES.OTRO;
      if (r.includes('cli') || r.includes('cliente')) return this.ROLES.CLIENTE;
      // Si no es ninguno conocido, devolver string normalizado
      return r;
    }

    // Si viene rolId numérico, usar el mapeo cargado desde la API
    const idVal = Number(user.rolId || user.rol_id || user.roleId);
    if (!isNaN(idVal) && this.ROLE_MAP_BY_ID[idVal]) {
      return this.ROLE_MAP_BY_ID[idVal];
    }

    // Fallback: cliente
    return this.ROLES.CLIENTE;
  },

  // Inicializar roles leyendo la API /roles y construyendo mapeos
  async initRoles() {
    try {
      // Usar helper API si está disponible
      let data = null;
      try {
        data = await API.get(API_CONFIG.ENDPOINTS.ROLES);
      } catch (e) {
        // fallback a fetch directo
        const res = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ROLES}`, { headers: API.getHeaders() });
        data = await res.json();
      }

      let rolesArr = [];
      if (data) {
        if (data.success && Array.isArray(data.data)) rolesArr = data.data;
        else if (Array.isArray(data)) rolesArr = data;
        else if (data.data && Array.isArray(data.data)) rolesArr = data.data;
      }

      // Construir mapeos
      rolesArr.forEach(r => {
        const nombre = (r.nombre || '').toString().toLowerCase();
        const id = Number(r.rolId || r.rol_id || r.id || r.roleId || r.rolId);
        if (!nombre) return;

        // Normalizar nombres comunes
        if (nombre.includes('admin')) {
          this.ROLES.ADMIN = nombre;
          if (!isNaN(id)) this.ROLE_MAP_BY_ID[id] = this.ROLES.ADMIN;
          return;
        }

        if (nombre.includes('emple') || nombre.includes('empleado')) {
          this.ROLES.OTRO = nombre;
          if (!isNaN(id)) this.ROLE_MAP_BY_ID[id] = this.ROLES.OTRO;
          return;
        }

        if (nombre.includes('cli') || nombre.includes('cliente')) {
          this.ROLES.CLIENTE = nombre;
          if (!isNaN(id)) this.ROLE_MAP_BY_ID[id] = this.ROLES.CLIENTE;
          return;
        }

        // Roles no reconocidos: añadir mapeo dinámico por id
        if (!isNaN(id)) this.ROLE_MAP_BY_ID[id] = nombre;
      });

      console.info('AuthManager: roles cargados', { ROLES: this.ROLES, ROLE_MAP_BY_ID: this.ROLE_MAP_BY_ID });
    } catch (err) {
      console.warn('AuthManager: no se pudieron cargar roles desde la API, usando valores por defecto', err);
    }
  },

  getCurrentUser() {
    return Storage.get('currentUser');
  },

  isAuthenticated() {
    const user = this.getCurrentUser();
    return user && user.token;
  },

  setCurrentUser(user) {
    Storage.set('currentUser', user);
  },

  // Verificación de roles
  getUserRole() {
    const user = this.getCurrentUser();
    return user ? (user.role || this.ROLES.CLIENTE) : null;
  },

  isCliente() {
    return this.getUserRole() === this.ROLES.CLIENTE;
  },

  isAdmin() {
    return this.getUserRole() === this.ROLES.ADMIN;
  },

  isOtro() {
    return this.getUserRole() === this.ROLES.OTRO;
  },

  hasRole(role) {
    return this.getUserRole() === role;
  },

  hasAnyRole(roles) {
    const userRole = this.getUserRole();
    return roles.includes(userRole);
  },

  logout() {
    Storage.remove('currentUser');
    showToast('Sesión cerrada exitosamente', 'info');
    goTo('index.html');
  },

  async login(email, password) {
    try {
      showLoading();

      // Intentar login con la API
      try {
        const data = await API.post(API_CONFIG.ENDPOINTS.LOGIN, { email, password });

        if (data.success && data.data) {
          const user = data.data;
          const userWithToken = {
            ...user,
            role: this.mapApiRole(user),
            token: user.token || data.token || 'token_' + Math.random().toString(36).substr(2, 9)
          };

          this.setCurrentUser(userWithToken);
          hideLoading();
          showToast('¡Bienvenido ' + (user.firstName || user.nombre || 'Usuario') + '!', 'success');
          return true;
        } else if (data.token) {
          // Si la respuesta viene directamente con token
          const userWithToken = {
            email: email,
            ...data,
            role: this.mapApiRole(data),
            token: data.token
          };
          this.setCurrentUser(userWithToken);
          hideLoading();
          showToast('¡Bienvenido!', 'success');
          return true;
        }
      } catch (apiError) {
        console.log('API login falló, usando fallback local:', apiError);
      }

      // Fallback: login local
      const users = Storage.get('users') || [];
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        hideLoading();
        showToast('Email o contraseña incorrectos', 'error');
        return false;
      }

      const userWithToken = {
        ...user,
        role: user.role || this.ROLES.CLIENTE,
        token: 'token_' + Math.random().toString(36).substr(2, 9)
      };

      this.setCurrentUser(userWithToken);
      hideLoading();
      showToast('¡Bienvenido ' + (user.firstName || user.nombre || 'Usuario') + '!', 'success');

      return true;
    } catch (error) {
      hideLoading();
      console.error('Error en login:', error);
      showToast('Error al iniciar sesión', 'error');
      return false;
    }
  },

  async register(userData) {
    try {
      showLoading();

      if (!this.validateRegistration(userData)) {
        hideLoading();
        return false;
      }

      // Intentar registro con la API
      try {
        const data = await API.post(API_CONFIG.ENDPOINTS.REGISTER, {
          nombre: userData.firstName,
          apellido: userData.lastName,
          email: userData.email,
          telefono: userData.phone,
          password: userData.password,
          rolId: 5
        })

        if (data.success && data.data) {
          const user = data.data;
          const userWithToken = {
            ...user,
            firstName: user.nombre || user.firstName,
            lastName: user.apellido || user.lastName,
            phone: user.telefono || user.phone,
            role: this.mapApiRole(user),
            token: user.token || data.token || 'token_' + Math.random().toString(36).substr(2, 9)
          };

          this.setCurrentUser(userWithToken);
          hideLoading();
          showToast('¡Cuenta creada exitosamente!', 'success');

          setTimeout(() => {
            const role = userWithToken.role;
            if (role === this.ROLES.ADMIN) {
              goTo('pages/admin/admin.html');
            } else if (role === this.ROLES.OTRO) {
              goTo('pages/empleado/index.html');
            } else {
              goTo('pages/cliente/perfil.html');
            }
          }, 500);

          return true;
        }
      } catch (apiError) {
        console.log('API register falló, usando fallback local:', apiError);
      }

      // Fallback: registro local
      const users = Storage.get('users') || [];

      if (users.find(u => u.email === userData.email)) {
        hideLoading();
        showToast('El email ya está registrado', 'error');
        return false;
      }

      const newUser = {
        id: 'user_' + Date.now(),
        ...userData,
        role: userData.role || this.ROLES.CLIENTE,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      Storage.set('users', users);

      const userWithToken = {
        ...newUser,
        token: 'token_' + Math.random().toString(36).substr(2, 9)
      };

      this.setCurrentUser(userWithToken);
      hideLoading();
      showToast('¡Cuenta creada exitosamente!', 'success');

      setTimeout(() => {
        goTo('pages/cliente/perfil.html');
      }, 500);

      return true;
    } catch (error) {
      hideLoading();
      console.error('Error en registro:', error);
      showToast('Error al crear la cuenta', 'error');
      return false;
    }
  },

  validateRegistration(userData) {
    if (!userData.firstName || !userData.firstName.trim()) {
      showToast('El nombre es requerido', 'error');
      return false;
    }

    if (!userData.lastName || !userData.lastName.trim()) {
      showToast('El apellido es requerido', 'error');
      return false;
    }

    if (!userData.email || !isValidEmail(userData.email)) {
      showToast('Email inválido', 'error');
      return false;
    }

    if (!userData.phone || !isValidPhone(userData.phone)) {
      showToast('Teléfono inválido (10 dígitos)', 'error');
      return false;
    }

    if (!userData.password || userData.password.length < 6) {
      showToast('La contraseña debe tener al menos 6 caracteres', 'error');
      return false;
    }

    return true;
  },

  requireAuth() {
    if (!this.isAuthenticated()) {
      showToast('Debes iniciar sesión', 'error');
      setTimeout(() => {
        const redirectTo = encodeURIComponent(window.location.pathname + window.location.search);
        goTo(`pages/cliente/login.html?redirect=${redirectTo}`);
      }, 1000);
      return false;
    }
    return true;
  },

  requireRole(requiredRole) {
    if (!this.requireAuth()) {
      return false;
    }

    const userRole = this.getUserRole();
    if (userRole !== requiredRole) {
      showToast('No tienes permisos para acceder a esta sección', 'error');
      setTimeout(() => {
        goTo('index.html');
      }, 1500);
      return false;
    }
    return true;
  },

  requireAnyRole(roles) {
    if (!this.requireAuth()) {
      return false;
    }

    if (!this.hasAnyRole(roles)) {
      showToast('No tienes permisos para acceder a esta sección', 'error');
      setTimeout(() => {
        goTo('index.html');
      }, 1500);
      return false;
    }
    return true;
  }
};

window.AuthManager = AuthManager;

// Inicializar roles al cargar el módulo (no bloquear el hilo)
if (window.AuthManager && typeof window.AuthManager.initRoles === 'function') {
  window.AuthManager.initRoles().catch(err => console.warn('initRoles error', err));
}



