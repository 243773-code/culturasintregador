

const CartManager = {
  getCart() {
    return Storage.get('cart') || [];
  },

  saveCart(cart) {
    Storage.set('cart', cart);
    updateCartCount();
  },

  addItem(product, size = null, qty = 1) {
    const cart = this.getCart();

    const needsSize = product.category === 'hombre' || product.category === 'mujer';

    if (needsSize && !size) {
      showToast('Por favor selecciona una talla', 'error');
      return false;
    }

    const existingItem = cart.find(item =>
      item.id === product.id && (needsSize ? item.size === size : true)
    );

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 0) + (qty || 1);
    } else {
      const newItem = {
        ...product,
        quantity: qty || 1
      };
      if (needsSize && size) {
        newItem.size = size;
      }
      cart.push(newItem);
    }

    this.saveCart(cart);
    showToast('Producto agregado al carrito', 'success');
    return true;
  },

  updateQuantity(itemId, size, newQuantity) {
    let cart = this.getCart();
    
    if (newQuantity <= 0) {
      cart = cart.filter(item => !(item.id === itemId && item.size === size));
    } else {
      const item = cart.find(item => item.id === itemId && item.size === size);
      if (item) {
        item.quantity = newQuantity;
      }
    }
    
    this.saveCart(cart);
  },

  removeItem(itemId, size) {
    let cart = this.getCart();
    cart = cart.filter(item => !(item.id === itemId && item.size === size));
    this.saveCart(cart);
    showToast('Producto eliminado del carrito', 'info');
  },

  clearCart() {
    this.saveCart([]);
    showToast('Carrito vaciado', 'info');
  },

  getTotal() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getTotalItems() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  proceedToCheckout() {
    if (this.getTotalItems() === 0) {
      showToast('Tu carrito está vacío', 'error');
      return;
    }

    if (!AuthManager.isAuthenticated()) {
      showToast('Debes iniciar sesión para realizar la compra', 'error');
      setTimeout(() => {
        const redirectTarget = encodeURIComponent('pages/cliente/carrito.html');
        goTo(`pages/cliente/login.html?redirect=${redirectTarget}`);
      }, 1000);
      return;
    }

    goTo('pages/cliente/carrito.html');
  }
};

window.CartManager = CartManager;

