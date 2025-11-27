
document.addEventListener('DOMContentLoaded', function() {
  cargarFavoritos();
});

async function cargarFavoritos() {
  const favoritos = Storage.get('favorites') || [];
  
  if (favoritos.length === 0) {
    mostrarProductosFavoritos([]);
    actualizarContador(0);
    return;
  }
  
  try {
    showLoading();
    
    // Cargar todos los productos favoritos desde la API
    const productosFavoritos = [];
    
    for (const favoritoId of favoritos) {
      try {
        const endpoint = API_CONFIG.ENDPOINTS.PRODUCTO_DETALLE.replace(':id', favoritoId);
        const data = await API.get(endpoint);
        
        let producto = null;
        if (data.success && data.data) {
          producto = data.data;
        } else if (data.id || data._id || data.name || data.nombre) {
          producto = data;
        }
        
        if (producto) {
          // Normalizar producto
          productosFavoritos.push({
            id: producto._id || producto.id,
            _id: producto._id || producto.id,
            name: producto.nombre || producto.name,
            nombre: producto.nombre || producto.name,
            price: producto.precio || producto.price,
            precio: producto.precio || producto.price,
            image: producto.imagen || producto.image || producto.imagenUrl,
            imagen: producto.img_url || producto.image || producto.imagenUrl,
            category: producto.categoria || producto.category,
            categoria: producto.categoria || producto.category,
            description: producto.descripcion || producto.description,
            descripcion: producto.descripcion || producto.description
          });
        }
      } catch (error) {
        console.error(`Error al cargar producto ${favoritoId}:`, error);
      }
    }
    
    hideLoading();
    mostrarProductosFavoritos(productosFavoritos);
    actualizarContador(productosFavoritos.length);
    
  } catch (error) {
    hideLoading();
    console.error('Error al cargar favoritos:', error);
    showToast('Error al cargar favoritos desde la API', 'error');
    
    // Mostrar lista vacía si hay error
    mostrarProductosFavoritos([]);
    actualizarContador(0);
  }
}

function mostrarProductosFavoritos(productos) {
  const grid = document.getElementById('productos-grid');
  const noProductos = document.getElementById('no-productos');

  if (productos.length === 0) {
    grid.innerHTML = '';
    noProductos.classList.remove('hidden');
    return;
  }

  noProductos.classList.add('hidden');

  grid.innerHTML = productos.map(producto => {
    const productoId = producto._id || producto.id;
    const nombre = producto.nombre || producto.name;
    const precio = producto.precio || producto.price;
    const imagen = producto.imagen || producto.image || producto.imagenUrl;
    
    return `
      <div class="producto-card" data-producto-id="${productoId}">
        <div class="producto-imagen-container">
          <img src="${imagen}" alt="${nombre}" class="producto-imagen">
          <button class="producto-favorito active" 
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

function toggleFavorito(event, productoId) {
  event.stopPropagation();
  
  const favoritos = Storage.get('favorites') || [];
  const index = favoritos.indexOf(productoId);
  
  if (index > -1) {
    favoritos.splice(index, 1);
    showToast('Eliminado de favoritos', 'info');
  } else {
    favoritos.push(productoId);
    showToast('Agregado a favoritos', 'success');
  }
  
  Storage.set('favorites', favoritos);
  updateFavoritesCount();
  
  // Actualizar UI
  const btn = event.currentTarget;
  btn.classList.toggle('active');
  
  // Recargar favoritos
  setTimeout(() => {
    cargarFavoritos();
  }, 300);
}

