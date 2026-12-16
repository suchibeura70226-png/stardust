
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "Electronics",
        price: 1999,
        oldPrice: 3999,
        discount: "50% OFF",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch Series X",
        category: "Electronics",
        price: 2499,
        oldPrice: 4999,
        discount: "50% OFF",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Classic Casual Sneakers",
        category: "Fashion",
        price: 1499,
        oldPrice: 2999,
        discount: "50% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Modern Travel Backpack",
        category: "Fashion",
        price: 999,
        oldPrice: 1799,
        discount: "44% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 5,
        name: "Minimalist Table Lamp",
        category: "Home",
        price: 799,
        oldPrice: 1299,
        discount: "38% OFF",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 6,
        name: "Luxury Skincare Set",
        category: "Beauty",
        price: 1299,
        oldPrice: 2199,
        discount: "41% OFF",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
        id: 7,
        name: "Wireless Music Speaker",
        category: "Electronics",
        price: 1799,
        oldPrice: 2999,
        discount: "40% OFF",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 8,
        name: "Modern Home Decor",
        category: "Home",
        price: 899,
        oldPrice: 1499,
        discount: "40% OFF",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"
    }
];

let cart = [];
let selectedCategory = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const formatPrice = price =>
    "₹" + price.toLocaleString("en-IN");

function renderProducts() {
    const search = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    document.getElementById("productTotal").textContent =
        `${filtered.length} Products`;

    if (!filtered.length) {
        productGrid.innerHTML =
            "<p>No products found. Try another search.</p>";
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
                <span class="discount">${product.discount}</span>
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <div class="rating">
                    <i class="fa fa-star"></i>
                    ${product.rating} / 5
                </div>

                <div>
                    <span class="price">${formatPrice(product.price)}</span>
                    <span class="old-price">${formatPrice(product.oldPrice)}</span>
                </div>

                <button class="add-cart" onclick="addToCart(${product.id})">
                    <i class="fa fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </article>
    `).join("");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast("✓ Product added to your cart!");
}

function updateCart() {
    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent =
        formatPrice(total);

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML =
            "<p>Your cart is empty. Start shopping!</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>${formatPrice(item.price)} × ${item.quantity}</p>
            </div>
            <button class="remove-item"
                    onclick="removeFromCart(${item.id})">
                <i class="fa fa-trash"></i>
            </button>
        </div>
    `).join("");
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    showToast("Product removed from cart");
}

// Category filtering
document.querySelectorAll(".category").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category.active")
            ?.classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        renderProducts();
    });
});

// Product search
searchInput.addEventListener("input", renderProducts);

// Cart panel
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function openCart() {
    cartPanel.classList.add("open");
    overlay.classList.add("show");
}

function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("show");
}

document.getElementById("cartButton")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// Demo checkout
document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    showToast("Demo checkout! Payment gateway not connected.");
});

renderProducts();
updateCart();
