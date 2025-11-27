

let categoriaActual = null;
let productosFiltrados = [];
let tallasCatalogo = [];

document.addEventListener('DOMContentLoaded', function() {
  // Obtener categoría de la URL
  categoriaActual = getUrlParam('cat');
  
  if (!categoriaActual) {
    goTo('index.html');
    return;
  }

  inicializarCategoria();
  inicializarFiltros();
  cargarTallasFiltro();
});

// Cargar tallas desde la API y renderizar el filtro dinámicamente
async function cargarTallasFiltro() {
  try {
    const resp = await API.get('/tallas');
    const tallas = (resp && (resp.data || resp)) || [];
    tallasCatalogo = tallas.map(t => ({ tallaId: t.tallaId, codigo: t.codigo, nombre: t.nombre }));

    const grid = document.querySelector('#tallas-filtro .tallas-grid');
    if (!grid) return;
    grid.innerHTML = '';

    tallasCatalogo.forEach(t => {
      const id = `talla_chk_${t.tallaId}`;
      const label = document.createElement('label');
      label.innerHTML = `<input type="checkbox" name="talla" value="${t.codigo}" data-talla-id="${t.tallaId}" id="${id}"> ${t.codigo} <span class="talla-nombre">${t.nombre}</span>`;
      grid.appendChild(label);
    });
  } catch (error) {
    console.error('Error cargando tallas para filtro:', error);
    // dejar el filtro con el HTML estático si falla
  }
}

function inicializarCategoria() {
  // Actualizar título
  const titulo = document.getElementById('categoria-title');
  titulo.textContent = capitalize(categoriaActual);

  // Cargar productos de la categoría
  cargarProductos();

  // Mostrar/ocultar filtro de tallas
  const tallasFiltro = document.getElementById('tallas-filtro');
  if (categoriaActual === 'accesorios') {
    tallasFiltro.style.display = 'none';
  } else {
    tallasFiltro.style.display = 'block';
  }
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

async function cargarProductos() {
  try {
    showLoading();
    
    // Asegurar que las categorías estén cargadas
    if (!API_CONFIG.CATEGORIAS) {
      await cargarCategorias();
    }
    
    // Mapear nombres de categoría a IDs numéricos
    const categoriaNombre = categoriaActual.toLowerCase();
    const categoriaId = getCategoriaId(categoriaNombre);
    
    if (!categoriaId) {
      console.error('Categoría no encontrada:', categoriaActual);
      hideLoading();
      showToast('Categoría no válida', 'error');
      goTo('index.html');
      return;
    }
    
    // Usar el endpoint de categoría de la API con el ID numérico
    const endpoint = API_CONFIG.ENDPOINTS.PRODUCTOS_CATEGORIA.replace(':cat', categoriaId);
    const data = await API.get(endpoint);
    
    let productos = [];
    
    // La API devuelve { data: [...] } o directamente un array
    if (data.success && data.data) {
      productos = Array.isArray(data.data) ? data.data : [];
    } else if (Array.isArray(data)) {
      productos = data;
    } else if (data.data && Array.isArray(data.data)) {
      productos = data.data;
    }
    
    console.log('Productos recibidos de la API:', productos);
    
    // Normalizar productos para compatibilidad con la estructura de la API
    // La API devuelve: productoId, categoriaId, nombre, descripcion, precio/precioBase, etc.
    productos = productos.map(p => {
      // Usar productoId como ID principal
      const productoId = p.productoId || p._id || p.id;
      const precio = p.precio || p.precioBase || p.price || 0;
      
      return {
        id: productoId,
        _id: productoId,
        productoId: productoId,
        name: p.nombre || p.name,
        nombre: p.nombre || p.name,
        price: precio,
        precio: precio,
        precioBase: p.precioBase || precio,
        img_url: p.img_url || p.imgUrl || p.imagen || p.image || p.imagenUrl || '',
        category: p.categoria || p.category || categoriaActual,
        categoria: p.categoria || p.category || categoriaActual,
        categoriaId: p.categoriaId,
        description: p.descripcion || p.description,
        descripcion: p.descripcion || p.description,
        sku: p.sku,
        stockTotal: p.stockTotal,
        stockMinimo: p.stockMinimo,
        puntoReorden: p.puntoReorden,
        estatusId: p.estatusId
      };
    });
    
    productosFiltrados = productos;
    mostrarProductos(productos);
    actualizarContador(productos.length);
    hideLoading();
    
  } catch (error) {
    hideLoading();
    console.error('Error al cargar productos:', error);
    showToast('Error al cargar productos desde la API', 'error');
    
    // Mostrar mensaje de error
    productosFiltrados = [];
    mostrarProductos([]);
    actualizarContador(0);
  }
}

function mostrarProductos(productos) {
  const grid = document.getElementById('productos-grid');
  const noProductos = document.getElementById('no-productos');

  if (productos.length === 0) {
    grid.innerHTML = '';
    noProductos.classList.remove('hidden');
    return;
  }

  noProductos.classList.add('hidden');

  grid.innerHTML = productos.map(producto => {
    // Usar productoId como identificador principal (estructura de la API)
    const productoId = producto.productoId || producto._id || producto.id;
    const nombre = producto.nombre || producto.name;
    const precio = producto.precio || producto.precioBase || producto.price || 0;
    const imagen = producto.img_url || producto.image || producto.imagenUrl || producto.imagen || '';
    const esFavorito = verificarFavorito(productoId);
    
    return `
      <div class="producto-card" data-producto-id="${productoId}">
        <div class="producto-imagen-container">
          <img src="${imagen}" alt="${nombre}" class="producto-imagen">
          <button class="producto-favorito ${esFavorito ? 'active' : ''}" 
                  data-producto-id="${productoId}"
                  onclick="toggleFavorito(event, '${productoId}')">
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="producto-info">
          <h3 class="producto-nombre">${nombre}</h3>
          <p class="producto-precio">${formatPrice(precio)}</p>
        </div>
      </div>
    `;
  }).join('');

  // Agregar event listeners a las tarjetas
  document.querySelectorAll('.producto-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.producto-favorito')) {
        const productoId = card.dataset.productoId;
        goTo(`pages/cliente/producto.html?id=${productoId}`);
      }
    });
  });
}

function actualizarContador(cantidad) {
  document.getElementById('productos-count').textContent = 
    `${cantidad} producto${cantidad !== 1 ? 's' : ''}`;
}

// Inicializar filtros
function inicializarFiltros() {
  const filtrosBtn = document.getElementById('filtros-btn');
  const filtrosPanel = document.getElementById('filtros-panel');
  const aplicarBtn = document.getElementById('aplicar-filtros');

  filtrosBtn.addEventListener('click', () => {
    filtrosPanel.classList.toggle('hidden');
  });

  aplicarBtn.addEventListener('click', aplicarFiltros);
}

async function aplicarFiltros() {
  const ordenar = document.getElementById('ordenar').value;
  
  // Usar productos ya cargados desde la API
  let productos = [...productosFiltrados];

  // Filtrar por tallas seleccionadas (si hay)
  const selectedTallaInputs = Array.from(document.querySelectorAll('#tallas-filtro input[name="talla"]:checked'));
  if (selectedTallaInputs.length > 0) {
    // obtener los tallaIds seleccionados
    const selectedTallaIds = selectedTallaInputs.map(i => Number(i.dataset.tallaId)).filter(Boolean);

    if (selectedTallaIds.length > 0) {
      // Traer producto-tallas y filtrar por productoId que tenga al menos una de las tallas seleccionadas
      try {
        const ptResp = await API.get(API_CONFIG.ENDPOINTS.PRODUCTO_TALLAS);
        const productoTallas = (ptResp && (ptResp.data || ptResp)) || [];

        const productoIdsConTalla = new Set();
        productoTallas.forEach(pt => {
          if (selectedTallaIds.includes(Number(pt.tallaId))) {
            productoIdsConTalla.add(String(pt.productoId));
          }
        });

        productos = productos.filter(p => productoIdsConTalla.has(String(p.productoId || p.id || p._id)));
      } catch (err) {
        console.error('Error obteniendo producto-tallas para filtrar por talla:', err);
        // si falla, no filtramos por talla
      }
    }
  }

  // Filtrar por rango de precio (si se especifica)
  try {
    const minInput = document.getElementById('precio-min');
    const maxInput = document.getElementById('precio-max');
    const minVal = minInput ? parseFloat(minInput.value) : NaN;
    const maxVal = maxInput ? parseFloat(maxInput.value) : NaN;

    if (!isNaN(minVal)) {
      productos = productos.filter(p => {
        const precio = Number(p.precio || p.price || p.precioBase || 0);
        return precio >= minVal;
      });
    }

    if (!isNaN(maxVal)) {
      productos = productos.filter(p => {
        const precio = Number(p.precio || p.price || p.precioBase || 0);
        return precio <= maxVal;
      });
    }
  } catch (e) {
    // si no existen inputs, ignorar
  }

  // Ordenar
  productos = ordenarProductos(productos, ordenar);

  productosFiltrados = productos;
  mostrarProductos(productos);
  actualizarContador(productos.length);
}

function ordenarProductos(productos, criterio) {
  const productosOrdenados = [...productos];
  
  switch(criterio) {
    case 'precio-asc':
      return productosOrdenados.sort((a, b) => {
        const precioA = a.precio || a.price || 0;
        const precioB = b.precio || b.price || 0;
        return precioA - precioB;
      });
    case 'precio-desc':
      return productosOrdenados.sort((a, b) => {
        const precioA = a.precio || a.price || 0;
        const precioB = b.precio || b.price || 0;
        return precioB - precioA;
      });
    default:
      return productosOrdenados;
  }
}

// Sistema de favoritos
function toggleFavorito(event, productoId) {
  event.stopPropagation();
  
  const favoritos = obtenerFavoritos();
  const index = favoritos.indexOf(productoId);
  
  if (index > -1) {
    favoritos.splice(index, 1);
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoId);
    showToast('Agregado a favoritos', 'success');
  }
  
  guardarFavoritos(favoritos);
  
  // Actualizar UI
  const btn = event.currentTarget;
  btn.classList.toggle('active');
  
  // Actualizar contador
  updateFavoritesCount();
}

function verificarFavorito(productoId) {
  const favoritos = obtenerFavoritos();
  return favoritos.includes(productoId);
}

function obtenerFavoritos() {
  const favoritos = Storage.get('favorites');
  return favoritos || [];
}

function guardarFavoritos(favoritos) {
  Storage.set('favorites', favoritos);
}

