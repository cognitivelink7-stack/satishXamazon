// Amazon Clone - Main JavaScript File

// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 49.99,
        rating: 4.5,
        image: "https://via.placeholder.com/250x200?text=Headphones",
        category: "Electronics"
    },
    {
        id: 2,
        name: "Smart Watch - Fitness Tracker",
        price: 129.99,
        rating: 4.7,
        image: "https://via.placeholder.com/250x200?text=Smart+Watch",
        category: "Electronics"
    },
    {
        id: 3,
        name: "Premium Coffee Maker",
        price: 79.99,
        rating: 4.3,
        image: "https://via.placeholder.com/250x200?text=Coffee+Maker",
        category: "Home"
    },
    {
        id: 4,
        name: "Laptop Backpack - Water Resistant",
        price: 34.99,
        rating: 4.6,
        image: "https://via.placeholder.com/250x200?text=Backpack",
        category: "Accessories"
    },
    {
        id: 5,
        name: "Portable Charger 20000mAh",
        price: 29.99,
        rating: 4.8,
        image: "https://via.placeholder.com/250x200?text=Power+Bank",
        category: "Electronics"
    },
    {
        id: 6,
        name: "Yoga Mat - Non-Slip Exercise Mat",
        price: 24.99,
        rating: 4.4,
        image: "https://via.placeholder.com/250x200?text=Yoga+Mat",
        category: "Sports"
    }
];

// Shopping Cart
let cart = [];

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
});

// Load and display products
function loadProducts(filteredProducts = products) {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

// Create product card HTML
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-title">${product.name}</div>
        <div class="product-rating">${generateStars(product.rating)}</div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        <button class="buy-now-btn" onclick="buyNow(${product.id})">Buy Now</button>
    `;
    return card;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '☆';
    }
    
    return stars + ` (${rating})`;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
    saveCartToLocalStorage();
}

// Buy now function
function buyNow(productId) {
    addToCart(productId);
    window.location.href = '#checkout';
    showNotification('Proceeding to checkout...');
}

// Update cart count display
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (!cartCount) return;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCount.style.display = 'block';
    } else {
        cartCount.style.display = 'none';
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #232f3e;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Search functionality
function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    loadProducts(filtered);
}

// Filter by category
function filterByCategory(category) {
    if (category === 'all') {
        loadProducts();
    } else {
        const filtered = products.filter(p => p.category === category);
        loadProducts(filtered);
    }
}

// Sort products
function sortProducts(sortBy) {
    let sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        default:
            break;
    }
    
    loadProducts(sorted);
}

// Setup event listeners
function setupEventListeners() {
    // Search bar
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', () => {
            searchProducts(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProducts(searchInput.value);
            }
        });
    }
    
    // Load cart from localStorage on page load
    loadCartFromLocalStorage();
}

// Save cart to localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('amazonCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCartToLocalStorage();
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartCount();
    saveCartToLocalStorage();
    showNotification('Cart cleared!');
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Console welcome message
console.log('%cWelcome to Amazon Clone!', 'color: #ff9900; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #232f3e; font-size: 14px;');
