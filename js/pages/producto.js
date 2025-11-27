

let productoActual = null;
let tallaSeleccionada = null;
let cantidadSeleccionada = 1;

document.addEventListener('DOMContentLoaded', function() {
  const productoId = getUrlParam('id');
  
  if (!productoId) {
    goTo('index.html');
    return;
  }
  
  cargarProducto(productoId);
  inicializarEventos();
});

async function cargarProducto(productoId) {
  try {
    showLoading();
    
    // Usar el objeto API de config.js
    const endpoint = API_CONFIG.ENDPOINTS.PRODUCTO_DETALLE.replace(':id', productoId);
    const data = await API.get(endpoint);
    
    console.log('Respuesta de la API del producto:', data);
    
    // Verificar si la respuesta tiene la estructura esperada
    if (data.success && data.data) {
      // Algunos endpoints devuelven data como array [producto]
      productoActual = Array.isArray(data.data) && data.data.length ? data.data[0] : data.data;
    } else if (data.id || data._id || data.name || data.nombre) {
      // Si la respuesta viene directamente con el producto
      productoActual = data;
    } else {
      throw new Error('Formato de respuesta inválido');
    }

    // Si la API incluye la URL de imagen en otros campos del response (ej. data.url)
    // priorizar cualquier campo disponible y asignarlo a productoActual.img_url
    try {
      if (productoActual && !productoActual.img_url) {
        // revisar varias ubicaciones posibles en la respuesta original
        const candidateUrls = [];
        // data (respuesta completa)
        if (data && typeof data === 'object') {
          if (data.url) candidateUrls.push(data.url);
          if (data.img_url) candidateUrls.push(data.img_url);
          if (data.image) candidateUrls.push(data.image);
        }

        // data.data (si existe y es objeto)
        const dd = data && data.data ? data.data : null;
        if (dd) {
          if (typeof dd === 'string') candidateUrls.push(dd);
          else if (Array.isArray(dd) && dd.length) {
            const first = dd[0];
            if (first && typeof first === 'object') {
              if (first.img_url) candidateUrls.push(first.img_url);
              if (first.image) candidateUrls.push(first.image);
              if (first.url) candidateUrls.push(first.url);
            }
          } else if (typeof dd === 'object') {
            if (dd.url) candidateUrls.push(dd.url);
            if (dd.img_url) candidateUrls.push(dd.img_url);
            if (dd.image) candidateUrls.push(dd.image);
          }
        }

        // asignar la primera URL válida encontrada
        const firstValid = candidateUrls.find(u => typeof u === 'string' && u.trim());
        if (firstValid) {
          productoActual.img_url = firstValid;
        }
      }
    } catch (e) {
      // no bloquear si algo no está presente
      console.warn('No fue posible normalizar la URL de la imagen del producto:', e);
    }
    
    // Cargar tallas relacionadas con este producto (producto-tallas)
    try {
      await cargarTallasParaProducto(productoId);
    } catch (e) {
      console.warn('No se pudieron cargar tallas para el producto:', e);
      productoActual.tallasDisponibles = [];
    }

    hideLoading();
    mostrarProducto();
    cargarProductosRelacionados();
    
  } catch (error) {
    hideLoading();
    console.error('Error al cargar producto:', error);
    showToast('Error al cargar el producto', 'error');
    setTimeout(() => goTo('index.html'), 2000);
  }
}

function mostrarProducto() {
  // Obtener datos del producto (compatibilidad con diferentes estructuras de API)
  // La API devuelve: productoId, nombre, descripcion, precio/precioBase, etc.
  const nombre = productoActual.nombre || productoActual.name;
  const precio = productoActual.precio || productoActual.precioBase || productoActual.price || 0;
  const descripcion = productoActual.descripcion || productoActual.description || '.';
  // Resolver la URL de la imagen soportando varios formatos devueltos por la API
  let imagen = '';
  if (productoActual.img_url) imagen = productoActual.img_url;
  else if (productoActual.image) imagen = productoActual.image;
  else if (productoActual.imagenUrl) imagen = productoActual.imagenUrl;
  else if (productoActual.images && Array.isArray(productoActual.images) && productoActual.images.length) {
    // soportar lista de imágenes
    const first = productoActual.images[0];
    imagen = first.url || first.src || first.path || first;
  }
  const categoria = productoActual.categoria || productoActual.category;
  // Usar productoId como identificador principal (estructura de la API)
  const productoId = productoActual.productoId || productoActual._id || productoActual.id;
  
  // Actualizar IDs del producto para usar el de la API
  productoActual.id = productoId;
  productoActual._id = productoId;
  productoActual.productoId = productoId;
  
  // Título y precio
  document.getElementById('producto-titulo').textContent = nombre;
  document.getElementById('producto-precio').textContent = formatPrice(precio);
  
  // Descripción
  document.getElementById('producto-descripcion').textContent = descripcion;
  
  // Imagen
  if (imagen) {
    document.getElementById('producto-imagen').src = imagen;
    document.getElementById('producto-imagen').alt = nombre;
  }
  
  // Favorito
  const esFavorito = verificarFavorito(productoId);
  const btnFavorito = document.getElementById('btn-favorito');
  if (esFavorito) {
    btnFavorito.classList.add('active');
  }
  
  // Tallas (solo para ropa)
  const esAccesorio = categoria === 'accesorios';
  
  if (esAccesorio) {
    document.getElementById('talla-selector').style.display = 'none';
  } else {
    document.getElementById('talla-selector').style.display = 'block';
    inicializarSelectorTallas();
  }
}

function inicializarSelectorTallas() {
  const container = document.getElementById('talla-selector');
  // Si ya cargamos tallas dinámicamente, crear botones desde productoActual.tallasDisponibles
  const tallas = productoActual && productoActual.tallasDisponibles ? productoActual.tallasDisponibles : [];

  // Si no hay botones estáticos en el HTML, construirlos dinámicamente
  if (tallas.length) {
    container.innerHTML = '';
    tallas.forEach(t => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'talla-btn';
      btn.textContent = `${t.codigo}` + (t.cantidad <= 0 ? ' (agotado)' : '');
      btn.dataset.size = t.codigo;
      btn.dataset.tallaId = t.tallaId;
      if (t.productoTallaId) btn.dataset.productoTallaId = t.productoTallaId;
      btn.dataset.cantidad = t.cantidad;

      if (t.cantidad <= 0) {
        btn.disabled = true;
        btn.classList.add('agotado');
      }

      btn.addEventListener('click', function() {
        // Remover selección anterior
        container.querySelectorAll('.talla-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        tallaSeleccionada = {
          codigo: this.dataset.size,
          tallaId: this.dataset.tallaId ? Number(this.dataset.tallaId) : null,
          productoTallaId: this.dataset.productoTallaId ? Number(this.dataset.productoTallaId) : null,
          cantidadDisponible: this.dataset.cantidad ? Number(this.dataset.cantidad) : 0
        };
        document.getElementById('talla-error').classList.add('hidden');
      });

      container.appendChild(btn);
    });
    return;
  }

  // Fallback: si el HTML ya contiene botones estáticos
  const staticBtns = container.querySelectorAll('.talla-btn');
  staticBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      staticBtns.forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
      tallaSeleccionada = { codigo: this.dataset.size, tallaId: this.dataset.tallaId ? Number(this.dataset.tallaId) : null, productoTallaId: this.dataset.productoTallaId ? Number(this.dataset.productoTallaId) : null, cantidadDisponible: this.dataset.cantidad ? Number(this.dataset.cantidad) : 0 };
      document.getElementById('talla-error').classList.add('hidden');
    });
  });
}

// Cargar tallas globales y las entradas de producto-tallas para este producto
async function cargarTallasParaProducto(productoId) {
  try {
    // 1) catálogo de tallas
    const tallasResp = await API.get('/tallas');
    const tallas = (tallasResp && (tallasResp.data || tallasResp)) || [];

    // 2) producto-tallas: intentar con filtro; si el API no acepta params, hacer fallback a traer todo
    let productoTallasResp;
    try {
      // Usar endpoint centralizado desde config
      productoTallasResp = await API.get(API_CONFIG.ENDPOINTS.PRODUCTO_TALLAS, { productoId });
    } catch (e) {
      productoTallasResp = await API.get(API_CONFIG.ENDPOINTS.PRODUCTO_TALLAS);
    }
    const productoTallas = (productoTallasResp && (productoTallasResp.data || productoTallasResp)) || [];
    const productoTallasFiltradas = productoTallas.filter(pt => String(pt.productoId) === String(productoId));

    // Unir tallas con cantidades
    const tallasDisponibles = tallas.map(t => {
      const pt = productoTallasFiltradas.find(x => Number(x.tallaId) === Number(t.tallaId));
      return {
        tallaId: t.tallaId,
        codigo: t.codigo,
        nombre: t.nombre,
        orden: t.orden,
        cantidad: pt ? (pt.cantidad || 0) : 0,
        productoTallaId: pt ? pt.productoTallaId : null
      };
    });

    productoActual.tallasDisponibles = tallasDisponibles;
    return tallasDisponibles;
  } catch (error) {
    console.error('Error cargando tallas para producto:', error);
    productoActual.tallasDisponibles = [];
    return [];
  }
}

function inicializarEventos() {
  // Botones de cantidad
  document.getElementById('btn-menos').addEventListener('click', () => {
    if (cantidadSeleccionada > 1) {
      cantidadSeleccionada--;
      document.getElementById('cantidad-input').value = cantidadSeleccionada;
    }
  });
  
  document.getElementById('btn-mas').addEventListener('click', () => {
    if (cantidadSeleccionada < 10) {
      cantidadSeleccionada++;
      document.getElementById('cantidad-input').value = cantidadSeleccionada;
    }
  });
  
  // Botón agregar al carrito
  document.getElementById('btn-agregar-carrito').addEventListener('click', agregarAlCarrito);
  
  // Botón comprar ahora
  document.getElementById('btn-comprar-ahora').addEventListener('click', comprarAhora);
  
  // Botón favorito
  document.getElementById('btn-favorito').addEventListener('click', toggleFavorito);
}

function agregarAlCarrito() {
  // Validar talla (solo para ropa)
  const categoria = productoActual.categoria || productoActual.category;
  const esAccesorio = categoria === 'accesorios';
  
  if (!esAccesorio && !tallaSeleccionada) {
    document.getElementById('talla-error').classList.remove('hidden');
    return;
  }
  
  // Preparar producto para el carrito (normalizar estructura)
  const productoCarrito = {
    id: productoActual.productoId || productoActual._id || productoActual.id,
    productoId: productoActual.productoId || productoActual._id || productoActual.id,
    name: productoActual.nombre || productoActual.name,
    price: productoActual.precio || productoActual.precioBase || productoActual.price,
    image: productoActual.img_url || productoActual.image || productoActual.imagenUrl,
    category: categoria,
    description: productoActual.descripcion || productoActual.description
  };
  // Añadir metadata de talla si aplica
  if (tallaSeleccionada) {
    productoCarrito.size = tallaSeleccionada.codigo;
    productoCarrito.tallaId = tallaSeleccionada.tallaId;
    productoCarrito.productoTallaId = tallaSeleccionada.productoTallaId;
    productoCarrito.stock = tallaSeleccionada.cantidadDisponible;
  }

  // Agregar al carrito usando CartManager (pasar cantidad seleccionada)
  const success = CartManager.addItem(productoCarrito, tallaSeleccionada ? tallaSeleccionada.codigo : null, cantidadSeleccionada);
  
  if (success) {
    // Resetear selección
    cantidadSeleccionada = 1;
    document.getElementById('cantidad-input').value = 1;
    if (!esAccesorio) {
      document.querySelectorAll('.talla-btn').forEach(btn => {
        btn.classList.remove('selected');
      });
      tallaSeleccionada = null;
    }
  }
}

function comprarAhora() {
  agregarAlCarrito();
  setTimeout(() => {
    goTo('pages/cliente/carrito.html');
  }, 500);
}

function toggleFavorito() {
  // Usar productoId como identificador principal (estructura de la API)
  const productoId = productoActual.productoId || productoActual._id || productoActual.id;
  const favoritos = obtenerFavoritos();
  const index = favoritos.indexOf(productoId);
  const btnFavorito = document.getElementById('btn-favorito');
  
  if (index > -1) {
    favoritos.splice(index, 1);
    btnFavorito.classList.remove('active');
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoId);
    btnFavorito.classList.add('active');
    showToast('Agregado a favoritos', 'success');
  }
  
  guardarFavoritos(favoritos);
  updateFavoritesCount();
}

async function cargarProductosRelacionados() {
  if (!productoActual.categoria && !productoActual.category && !productoActual.categoriaId) return;
  
  // Obtener categoría: puede ser nombre o ID
  const categoria = productoActual.categoria || productoActual.category;
  const categoriaId = productoActual.categoriaId;
  const productoId = productoActual.productoId || productoActual._id || productoActual.id;
  
  // Mapear categoría a ID numérico
  let categoriaIdNum = categoriaId;
  
  if (!categoriaIdNum && categoria) {
    // Asegurar que las categorías estén cargadas
    if (!API_CONFIG.CATEGORIAS) {
      await cargarCategorias();
    }
    
    // Si tenemos el nombre, mapearlo al ID
    categoriaIdNum = getCategoriaId(categoria);
  }
  
  if (!categoriaIdNum) {
    console.warn('No se pudo determinar el ID de categoría');
    return;
  }
  
  try {
    // Usar el endpoint de categoría de la API con el ID numérico
    const endpoint = API_CONFIG.ENDPOINTS.PRODUCTOS_CATEGORIA.replace(':cat', categoriaIdNum);
    const data = await API.get(endpoint);
    
    let productos = [];
    
    if (data.success && data.data) {
      productos = Array.isArray(data.data) ? data.data : [];
    } else if (Array.isArray(data)) {
      productos = data;
    } else if (data.data && Array.isArray(data.data)) {
      productos = data.data;
    }
    
    // Normalizar productos y filtrar (excluir el actual)
    const relacionados = productos
      .map(p => {
        const pId = p.productoId || p._id || p.id;
        return {
          productoId: pId,
          _id: pId,
          id: pId,
          nombre: p.nombre || p.name,
          name: p.nombre || p.name,
          precio: p.precio || p.precioBase || p.price,
          price: p.precio || p.precioBase || p.price,
          imagen: p.imagen || p.image || p.imagenUrl,
          image: p.imagen || p.image || p.imagenUrl,
          categoria: p.categoria || p.category,
          category: p.categoria || p.category
        };
      })
      .filter(p => {
        const pId = p.productoId || p._id || p.id;
        return pId !== productoId;
      })
      .slice(0, 4);
    
    if (relacionados.length > 0) {
      mostrarProductosRelacionados(relacionados);
      return;
    }
  } catch (error) {
    console.error('Error al cargar productos relacionados:', error);
    // No mostrar productos relacionados si hay error
  }
}

function mostrarProductosRelacionados(productos) {
  document.getElementById('productos-relacionados').style.display = 'block';
  const grid = document.getElementById('relacionados-grid');
  
  grid.innerHTML = productos.map(producto => {
    // Usar productoId como identificador principal (estructura de la API)
    const productoId = producto.productoId || producto._id || producto.id;
    const nombre = producto.nombre || producto.name;
    const precio = producto.precio || producto.precioBase || producto.price || 0;
    const imagen = producto.imagen || producto.image || producto.imagenUrl || '';
    const productPath = `pages/cliente/producto.html?id=${productoId}`;
    
    return `
      <div class="producto-relacionado" onclick="goTo('${productPath}')">
        <img src="${imagen}" alt="${nombre}" class="producto-relacionado-imagen">
        <div class="producto-relacionado-info">
          <h3 class="producto-relacionado-nombre">${nombre}</h3>
          <p class="producto-relacionado-precio">${formatPrice(precio)}</p>
        </div>
      </div>
    `;
  }).join('');
}

// Utilidades de favoritos
function verificarFavorito(productoId) {
  const favoritos = obtenerFavoritos();
  // Verificar tanto por ID como por _id o productoId para compatibilidad
  return favoritos.includes(productoId) || 
         favoritos.some(f => f === productoId || 
                           (typeof f === 'object' && (f.id === productoId || f.productoId === productoId)));
}

function obtenerFavoritos() {
  const favoritos = Storage.get('favorites');
  return favoritos || [];
}

function guardarFavoritos(favoritos) {
  Storage.set('favorites', favoritos);
}

