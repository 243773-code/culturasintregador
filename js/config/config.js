

const API_CONFIG = {
  BASE_URL: 'http://52.22.74.214:7070/api',
  ENDPOINTS: {
    PRODUCTOS: '/productos',
    PRODUCTO_DETALLE: '/productos/:id',
    PRODUCTOS_CATEGORIA: '/productos/categoria/:cat',
      ROLES: '/roles',
    PRODUCTO_TALLAS: '/producto-tallas',
    PRODUCTO_TALLAS_ID: '/producto-tallas/:id',
    PRODUCTO_TALLAS_CANTIDAD: '/producto-tallas/:id/cantidad',
    CATEGORIAS: '/categorias',
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PERFIL: '/auth/perfil',
    LOGOUT: '/auth/logout',
    CARRITO: '/carrito',
    CARRITO_ITEM: '/carrito/:id',
    PEDIDOS: '/pedidos',
    PEDIDO_DETALLE: '/pedidos/:id',
    FAVORITOS: '/favoritos',
    FAVORITO_TOGGLE: '/favoritos/:id',
    DIRECCION: '/usuario/direccion',
    ACTUALIZAR_PERFIL: '/usuario/perfil'
  },
  // Mapeo de nombres de categoría a IDs numéricos (fallback si la API falla)
  CATEGORIAS_FALLBACK: {
    'hombre': 1,
    'mujer': 2,
    'accesorios': 3,
    // También permitir IDs directos
    1: 1,
    2: 2,
    3: 3
  },
  // Categorías cargadas dinámicamente desde la API
  CATEGORIAS: null
};

// PRODUCTS_DATA eliminado - ahora usamos solo datos de la API

const CATEGORY_IMAGES = {
  hombre: 'https://images.unsplash.com/photo-1554638263-c62cbd0a1dcc?w=1080',
  mujer: 'https://images.unsplash.com/photo-1511550521256-8526928a8af5?w=1080',
  accesorios: 'https://images.unsplash.com/photo-1724896728499-2e7ecef652a8?w=1080'
};

const API = {
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    
    try {
      const user = JSON.parse(localStorage.getItem('currentUser'));
      if (user && user.token) {
        headers['Authorization'] = `Bearer ${user.token}`;
      }
    } catch (e) {
      // Si no hay usuario, continuar sin token
    }
    
    return headers;
  },

  async request(endpoint, options = {}) {
    try {
      // Reemplazar parámetros en el endpoint (:id, :cat, etc.)
      let finalEndpoint = endpoint;

      console.log(finalEndpoint)
      
      if (options.params) {
        Object.keys(options.params).forEach(key => {
          finalEndpoint = finalEndpoint.replace(`:${key}`, options.params[key]);
        });
        delete options.params;
      }
      
      const url = `${API_CONFIG.BASE_URL}${finalEndpoint}`;
      const config = {
        method: options.method || 'GET',
        headers: this.getHeaders(),
        ...options
      };

      // Si hay body, convertirlo a JSON
      if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
      }

      const response = await fetch(url, config);
      
      // Intentar parsear JSON, pero manejar respuestas vacías
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        try {
          data = JSON.parse(text);
        } catch {
          data = { message: text || 'Error en la petición' };
        }
      }

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Error en la petición');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
  
  // Métodos helper
  async get(endpoint, params = {}) {
    return this.request(endpoint, { method: 'GET', params });
  },
  
  async post(endpoint, data = {}) {
    console.log(data, endpoint)
    return this.request(endpoint, { method: 'POST', body: data });
  },
  
  async put(endpoint, data = {}) {
    return this.request(endpoint, { method: 'PATCH', body: data });
  },
  
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
};

// Función para cargar categorías desde la API
async function cargarCategorias() {
  try {
    const data = await API.get(API_CONFIG.ENDPOINTS.CATEGORIAS);
    
    let categorias = [];
    
    if (data.success && data.data) {
      categorias = Array.isArray(data.data) ? data.data : [];
    } else if (Array.isArray(data)) {
      categorias = data;
    } else if (data.data && Array.isArray(data.data)) {
      categorias = data.data;
    }
    
    // Crear mapeo dinámico: nombre (lowercase) -> categoriaId
    const categoriasMap = {};
    categorias.forEach(cat => {
      const nombreLower = (cat.nombre || '').toLowerCase();
      const categoriaId = cat.categoriaId;
      if (nombreLower && categoriaId) {
        categoriasMap[nombreLower] = categoriaId;
        // También permitir acceso directo por ID
        categoriasMap[categoriaId] = categoriaId;
      }
    });
    
    API_CONFIG.CATEGORIAS = categoriasMap;
    console.log('Categorías cargadas desde la API:', categoriasMap);
    
    return categoriasMap;
  } catch (error) {
    console.error('Error al cargar categorías desde la API, usando fallback:', error);
    // Usar fallback si la API falla
    API_CONFIG.CATEGORIAS = API_CONFIG.CATEGORIAS_FALLBACK;
    return API_CONFIG.CATEGORIAS_FALLBACK;
  }
}

// Función helper para obtener el ID de categoría por nombre
function getCategoriaId(nombreCategoria) {
  if (!nombreCategoria) return null;
  
  const nombreLower = nombreCategoria.toLowerCase();
  
  // Si las categorías ya están cargadas, usarlas
  if (API_CONFIG.CATEGORIAS) {
    return API_CONFIG.CATEGORIAS[nombreLower] || API_CONFIG.CATEGORIAS[nombreLower];
  }
  
  // Si no, usar fallback
  return API_CONFIG.CATEGORIAS_FALLBACK[nombreLower] || null;
}

// Cargar categorías al inicializar
cargarCategorias();

window.API_CONFIG = API_CONFIG;
window.CATEGORY_IMAGES = CATEGORY_IMAGES;
window.API = API;
window.cargarCategorias = cargarCategorias;
window.getCategoriaId = getCategoriaId;

