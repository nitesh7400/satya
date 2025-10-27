let cart = [];

// Filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    btn.classList.add('active');
    
    const category = btn.dataset.category;
    
    products.forEach(product => {
      if (category === 'all' || product.dataset.category === category) {
        product.classList.remove('hidden');
      } else {
        product.classList.add('hidden');
      }
    });
  });
});

// Add to cart functionality
const addCartButtons = document.querySelectorAll('.add-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPrice = document.getElementById('total-price');

addCartButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const productEl = e.target.closest('.product');
    const product = {
      name: productEl.dataset.name,
      price: parseFloat(productEl.dataset.price),
      img: productEl.dataset.img
    };
    
    cart.push(product);
    updateCart();
    
    // Visual feedback
    btn.textContent = 'Added!';
    btn.style.background = '#27ae60';
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.style.background = '#1a1a1a';
    }, 1000);
  });
});

// Open/Close cart
cartBtn.addEventListener('click', () => {
  cartSidebar.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
  cartSidebar.classList.remove('open');
});

// Update cart display
function updateCart() {
  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align:center; color:#999; padding:2rem;">Your cart is empty</p>';
  } else {
    cart.forEach((item, index) => {
      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toLocaleString()}</p>
          <button class="remove-item" data-index="${index}">Remove</button>
        </div>
      `;
      cartItemsContainer.appendChild(cartItem);
    });
    
    // Add remove functionality
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.target.dataset.index);
        cart.splice(index, 1);
        updateCart();
      });
    });
  }
  
  // Update cart count and total
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = total.toLocaleString();
}

// Checkout
document.getElementById('checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
  } else {
    alert(`Thank you for your purchase! Total: $${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}`);
    cart = [];
    updateCart();
    cartSidebar.classList.remove('open');
  }
});

// Initialize
updateCart();
