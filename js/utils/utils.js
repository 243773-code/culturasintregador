

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

function formatPrice(price) {
  return `$${price.toLocaleString('es-MX')}`;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

function getPathPrefix() {
  const pathname = window.location.pathname.replace(/\\/g, '/');
  if (pathname.includes('/pages/cliente/')) return '../../';
  if (pathname.includes('/pages/admin/')) return '../../';
  if (pathname.includes('/pages/empleado/')) return '../../';
  if (pathname.includes('/pages/')) return '../';
  return '';
}

function resolvePath(targetPath = '') {
  if (!targetPath) {
    return getPathPrefix();
  }

  const absoluteProtocols = /^(?:[a-z]+:)?\/\//i;
  if (absoluteProtocols.test(targetPath) || targetPath.startsWith('mailto:') || targetPath.startsWith('data:')) {
    return targetPath;
  }

  if (targetPath.startsWith('/') || targetPath.startsWith('../') || targetPath.startsWith('./')) {
    return targetPath;
  }

  return `${getPathPrefix()}${targetPath}`;
}

function goTo(targetPath) {
  window.location.href = resolvePath(targetPath);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const Storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }
};

function updateCartCount() {
  const cart = Storage.get('cart') || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById('cart-count');
  
  if (cartCountElement) {
    if (totalItems > 0) {
      cartCountElement.textContent = totalItems;
      cartCountElement.classList.remove('hidden');
    } else {
      cartCountElement.classList.add('hidden');
    }
  }
}

function updateFavoritesCount() {
  const favorites = Storage.get('favorites') || [];
  const favCount = favorites.length;
  const favCountElement = document.getElementById('favorites-count');
  
  if (favCountElement) {
    if (favCount > 0) {
      favCountElement.textContent = favCount;
      favCountElement.classList.remove('hidden');
    } else {
      favCountElement.classList.add('hidden');
    }
  }
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.remove('hidden');
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.focus();
      searchInput.value = '';
      renderSearchResults('');
    }
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

async function renderSearchResults(query) {
  const searchResults = document.getElementById('search-results');
  if (!searchResults) return;

  if (!query.trim()) {
    searchResults.innerHTML = `
      <div class="search-empty">
        <p>Escribe para buscar productos...</p>
      </div>
    `;
    return;
  }

  try {
    // Buscar en la API
    const endpoint = `${API_CONFIG.ENDPOINTS.PRODUCTOS}?search=${encodeURIComponent(query)}`;
    const data = await API.get(endpoint);
    
    let products = [];
    
    if (data.success && data.data) {
      products = Array.isArray(data.data) ? data.data : [];
    } else if (Array.isArray(data)) {
      products = data;
    }
    
    // Si no hay resultados en la API, no mostrar nada
    
    if (products.length === 0) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <p>No se encontraron productos para "${query}"</p>
        </div>
      `;
      return;
    }

    let resultsHTML = '';
    products.forEach(product => {
      const productoId = product._id || product.id;
      const nombre = product.nombre || product.name;
      const precio = product.precio || product.price;
      const imagen = product.imagen || product.image || product.imagenUrl;
      const productPath = `pages/cliente/producto.html?id=${productoId}`;
      
      resultsHTML += `
        <div class="search-result-item" onclick="goTo('${productPath}')">
          <img src="${imagen}" alt="${nombre}">
          <div class="search-result-info">
            <div class="search-result-name">${nombre}</div>
            <div class="search-result-price">${formatPrice(precio)}</div>
          </div>
        </div>
      `;
    });

    searchResults.innerHTML = resultsHTML;
    
  } catch (error) {
    console.error('Error en búsqueda:', error);
    searchResults.innerHTML = `
      <div class="search-empty">
        <p>Error al buscar productos. Por favor, intenta de nuevo.</p>
      </div>
    `;
  }
}

function navigateToProfile() {
  const user = Storage.get('currentUser');
  const role = AuthManager.getUserRole();
  
  if (user) {
    // Redirigir según el rol
    if (role === AuthManager.ROLES.ADMIN) {
      goTo('pages/admin/admin.html');
    } else if (role === AuthManager.ROLES.OTRO) {
      goTo('pages/empleado/index.html');
    } else {
      goTo('pages/cliente/perfil.html');
    }
  } else {
    goTo('pages/cliente/login.html');
  }
}

function showLoading() {
  const loader = document.createElement('div');
  loader.id = 'loading-spinner';
  loader.className = 'loading-spinner';
  loader.innerHTML = '<div class="spinner"></div>';
  document.body.appendChild(loader);
}

function hideLoading() {
  const loader = document.getElementById('loading-spinner');
  if (loader) {
    loader.remove();
  }
}

function initSearchListener() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    const debouncedSearch = debounce((value) => {
      renderSearchResults(value);
    }, 300);

    searchInput.addEventListener('input', function() {
      debouncedSearch(this.value);
    });
  }
}

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  updateFavoritesCount();
  initSearchListener();
  
  const searchModal = document.getElementById('search-modal');
  if (searchModal) {
    searchModal.addEventListener('click', function(e) {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }
});

// Funciones de utilidad para roles
function redirectByRole() {
  if (!AuthManager.isAuthenticated()) {
    return;
  }

  const role = AuthManager.getUserRole();
  const currentPath = window.location.pathname;

  // Si ya está en una ruta de su rol, no redirigir
  if (currentPath.includes(`/${role}/`) || currentPath.includes(`\\${role}\\`)) {
    return;
  }

  // Redirigir según el rol
  if (role === AuthManager.ROLES.ADMIN) {
    if (!currentPath.includes('admin')) {
      goTo('pages/admin/admin.html');
    }
  } else if (role === AuthManager.ROLES.OTRO) {
    if (!currentPath.includes('empleado')) {
      goTo('pages/empleado/index.html');
    }
  } else {
    // Cliente - puede estar en cualquier parte pública
    if (currentPath.includes('admin') || currentPath.includes('empleado')) {
      goTo('index.html');
    }
  }
}

function getRoleDisplayName(role) {
  const roleNames = {
    'cliente': 'Cliente',
    'admin': 'Administrador',
    'otro': 'Empleado'
  };
  return roleNames[role] || role;
}

window.showToast = showToast;
window.getUrlParam = getUrlParam;
window.formatPrice = formatPrice;
window.isValidEmail = isValidEmail;
window.isValidPhone = isValidPhone;
window.Storage = Storage;
window.updateCartCount = updateCartCount;
window.updateFavoritesCount = updateFavoritesCount;
window.openSearchModal = openSearchModal;
window.closeSearchModal = closeSearchModal;
window.navigateToProfile = navigateToProfile;
window.resolvePath = resolvePath;
window.goTo = goTo;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.redirectByRole = redirectByRole;
window.getRoleDisplayName = getRoleDisplayName;

