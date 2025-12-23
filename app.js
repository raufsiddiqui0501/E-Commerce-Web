const products = [
    { id: 1, name: 'Premium Watch', price: 15999, category: 'Accessories', rating: 4.5, image: 'Assest/watch.jpg' },
    { id: 2, name: 'Wireless Headphones', price: 8999, category: 'Electronics', rating: 4.8, image: 'Assest/headphone .jpg' },
    { id: 3, name: 'Smart Fitness Band', price: 3999, category: 'Fitness', rating: 4.3, image: 'Assest/fitness band.jpg' },
    { id: 4, name: 'Designer Sunglasses', price: 5999, category: 'Accessories', rating: 4.6, image: 'Assest/sunglasses.jpg' },
    { id: 5, name: 'Leather Wallet', price: 2999, category: 'Accessories', rating: 4.4, image: 'Assest/wallet.jpg' },
    { id: 6, name: 'Bluetooth Speaker', price: 6999, category: 'Electronics', rating: 4.7, image: 'Assest/speaker.jpg' },
    { id: 7, name: 'Running Shoes', price: 12999, category: 'Footwear', rating: 4.5, image: 'Assest/shoes.jpg' },
    { id: 8, name: 'Backpack', price: 4999, category: 'Bags', rating: 4.2, image: 'Assest/backpack.jpg' },
    { id: 9, name: 'Smart Phone Stand', price: 1999, category: 'Accessories', rating: 4.3, image: 'Assest/stand.jpg' },
    { id: 10, name: 'Wireless Keyboard', price: 5499, category: 'Electronics', rating: 4.6, image: 'Assest/key.jpg'}
];

let cart = [];
let isLoggedIn = false;
let authMode = 'login'; 

document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    showPage('home');
});

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
       card.innerHTML = `
    <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h4 class="product-name">${product.name}</h4>
        <div class="product-rating">
            <span class="star">★</span>
            <span class="rating-value">${product.rating}</span>
        </div>
        <div class="product-footer">
            <span class="product-price">₹${product.price}</span>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    </div>
`;
        grid.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        alert('Product added to cart!');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

function renderCart() {
    const cartContent = document.getElementById('cartContent');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Your cart is empty</p>
                <button class="continue-shopping-btn" onclick="showPage('home')">Continue Shopping</button>
            </div>
        `;
    } else {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        
        let itemsHTML = '';
        cart.forEach((item, index) => {
            itemsHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.category}</p>
                    </div>
                    <div class="cart-item-actions">
                        <span class="cart-item-price">₹${item.price}</span>
                        <button class="remove-btn" onclick="removeFromCart(${index})">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        });
        
        cartContent.innerHTML = `
            <div class="cart-items">
                ${itemsHTML}
            </div>
            <div class="cart-total">
                <div class="total-row">
                    <span class="total-label">Total:</span>
                    <span class="total-amount">₹${total}</span>
                </div>
                <button class="checkout-btn">Proceed to Checkout</button>
            </div>
        `;
    }
}


function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const pageMap = {
        'home': 'homePage',
        'about': 'aboutPage',
        'contact': 'contactPage',
        'cart': 'cartPage'
    };
    
    const pageId = pageMap[pageName];
    if (pageId) {
        document.getElementById(pageId).classList.add('active');
        if (pageName === 'cart') {
            renderCart();
        }
    }
    
    window.scrollTo(0, 0);
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
}

function openAuthModal(mode) {
    authMode = mode;
    const modal = document.getElementById('authModal');
    const modalTitle = document.getElementById('modalTitle');
    const signupNameField = document.getElementById('signupNameField');
    const switchModeLink = document.getElementById('switchModeLink');
    
    if (mode === 'login') {
        modalTitle.textContent = 'Login';
        signupNameField.style.display = 'none';
        switchModeLink.textContent = "Don't have an account? Sign Up";
        document.querySelector('.submit-btn').textContent = 'Login';
    } else {
        modalTitle.textContent = 'Sign Up';
        signupNameField.style.display = 'block';
        switchModeLink.textContent = 'Already have an account? Login';
        document.querySelector('.submit-btn').textContent = 'Sign Up';
    }
    
    modal.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

function switchAuthMode() {
    event.preventDefault();
    const newMode = authMode === 'login' ? 'signup' : 'login';
    openAuthModal(newMode);
}

function handleAuth() {
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    
    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }
    
    if (authMode === 'signup') {
        const name = document.getElementById('authName').value;
        if (!name) {
            alert('Please fill all fields');
            return;
        }
    }
    isLoggedIn = true;
    closeAuthModal();
    updateLoginButton();
    alert(authMode === 'login' ? 'Login successful!' : 'Account created successfully!');
}

function updateLoginButton() {
    const loginBtn = document.getElementById('loginBtn');
    if (isLoggedIn) {
        loginBtn.textContent = 'Logout';
        loginBtn.onclick = function() {
            isLoggedIn = false;
            updateLoginButton();
            alert('Logged out successfully!');
        };
    } else {
        loginBtn.textContent = 'Login';
        loginBtn.onclick = function() {
            openAuthModal('login');
        };
    }
}

function submitContact() {
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!name || !email || !message) {
        alert('Please fill all fields');
        return;
    }
    
    alert('Message sent successfully!');

    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
}


window.onclick = function(event) {
    const modal = document.getElementById('authModal');
    if (event.target === modal) {
        closeAuthModal();
    }
}