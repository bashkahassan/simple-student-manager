// ✅ Products will DEFINITELY load with this code
console.log("🔥 Script loaded successfully!");

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 200.99,
        description: "Premium noise-cancelling with 40hr battery",
        category: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop"
    },
    {
        id: 2,
        name: "Smartwatch Ultra",
        price: 150.99,
        description: "Fitness tracking + GPS + 14-day battery",
        category: "Wearables",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=250&fit=crop"
    },
    {
        id: 3,
        name: "Gaming Laptop",
        price: 1600.99,
        description: "RTX 4080 + i9 + 32GB RAM + 1TB SSD",
        category: "Laptops",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=250&fit=crop"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        price: 50.99,
        description: "8K DPI + RGB + 200hr battery life",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=250&fit=crop"
    },
    {
        id: 5,
        name: "4K Action Camera",
        price: 100.99,
        description: "Waterproof + stabilization + wide-angle",
        category: "Cameras",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop"
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 85.99,
        description: "RGB + hot-swappable + aluminum frame",
        category: "Keyboards",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=250&fit=crop"
    },
    ];

const productsContainer = document.getElementById('productsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');

// 🛑 STOP LOADING SPINNER
function hideLoading() {
    loadingSpinner.style.display = 'none';
    document.querySelector('.page-header p').textContent = 'Discover our latest tech products';
}
function showLoading() {
    loadingSpinner.style.display = 'block';
    document.querySelector('.page-header p').textContent = 'Discover our latest tech products';
}
// ✅ CREATE SINGLE PRODUCT CARD
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" 
             onerror="this.src='https://via.placeholder.com/400x250/667eea/ffffff?text=No+Image'">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <p class="product-description">${product.description}</p>
        <button class="product-btn" onclick="addToCart(${product.id})">
            🛒 Add to Cart
        </button>
    `;
    return card;
}

// 🛒 ADD TO CART FUNCTION
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    alert(`✅ "${product.name}" added to cart!\n💰 $${product.price}`);
};

// 🔥 MAIN RENDER FUNCTION
function renderProducts() {
    console.log(`🎨 Rendering ${products.length} products...`);
    
    productsContainer.innerHTML = ''; 
    // Clear container
    //start loader
    products.forEach(product => {
        const card = createProductCard(product);
        productsContainer.appendChild(card);
    });
    
    ///hideLoading();
    console.log('✅ Products rendered successfully!');
}

// 🚀 PAGE LOAD
document.addEventListener('DOMContentLoaded', function() {
    showLoading();
    console.log('📱 DOM loaded, rendering products...');
    //strart loader
    setTimeout(() => {
        renderProducts();
    }, 10000);
 
    hideLoading();

});