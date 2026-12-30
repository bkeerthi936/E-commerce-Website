const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Men's T-Shirt",
        price: 599,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 4,
        name: "Women's Jacket",
        price: 1299,
        category: "Clothing",
        image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=400"
    },
    {
        id: 5,
        name: "Handbag",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    }
];


let selectedCategory = "All";
let cart = [];

function displayProducts() {
    const list = document.getElementById("product-list");
    const search = document.getElementById("search").value.toLowerCase();
    const min = Number(document.getElementById("min-price").value) || 0;
    const maxInput = document.getElementById("max-price").value;
    const max = maxInput === "" ? Infinity : Number(maxInput);

    list.innerHTML = "";

    const filtered = products.filter(product =>
        (selectedCategory === "All" ||
         product.category === selectedCategory) &&
        product.name.toLowerCase().includes(search) &&
        product.price >= min &&
        product.price <= max
    );

    if (filtered.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        list.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="showProductDetails(${product.id})">
                  View Details
                </button>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterCategory(category) {
    selectedCategory = category;
    displayProducts();
}

function addToCart(id) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    displayCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        total += product.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${product.name}</span>
                <span>₹${product.price}</span>
                <span>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </span>
                <button onclick="removeFromCart(${item.id})">
                   Remove
                </button>
            </div>
        `;
    });

    document.getElementById("cart-total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}

displayProducts();
displayCart();
function showProductDetails(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    const details = document.getElementById("product-details");
    const content = document.getElementById("details-content");

    content.innerHTML = `
        <div class="details-card">
            <img src="${product.image}" alt="${product.name}">

            <div class="details-info">
                <h2>${product.name}</h2>
                <p>Category: ${product.category}</p>
                <p class="details-price">₹${product.price}</p>

                <p>
                    Explore our ${product.name}.
                    A great choice from our ${product.category}
                    collection at ShopEase.
                </p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
                <button onclick="addToWishlist(${product.id})">
                  ❤️ Add to Wishlist
                </button>
                <button onclick="buyNow(${product.id})">
                    Buy Now
                </button>
            </div>
        </div>
    `;

    details.hidden = false;
    details.scrollIntoView({ behavior: "smooth" });
}

function backToProducts() {
    document.getElementById("product-details").hidden = true;

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
function buyNow(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    alert(
        "Order Confirmation\n\n" +
        "Product: " + product.name + "\n" +
        "Price: ₹" + product.price + "\n\n" +
        "Thank you for shopping with ShopEase!"
    );
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let summary = "";

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        const subtotal = product.price * item.quantity;

        total += subtotal;

        summary += `
            <p>${product.name} × ${item.quantity}
            = ₹${subtotal}</p>
        `;
    });

    summary += `<h3>Grand Total: ₹${total}</h3>`;

    document.getElementById("checkout-summary").innerHTML = summary;

    document.getElementById("checkout").hidden = false;

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}


function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const email = document.getElementById("customer-email").value;

    const orderItems = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        return {
            name: product.name,
            price: product.price,
            quantity: item.quantity
        };
    });

    const total = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {
        id: Date.now(),
        customer: name,
        email: email,
        items: orderItems,
        total: total,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order placed successfully! Thank you, " + name + "!");

    cart = [];
    displayCart();

    document.getElementById("checkout-form").reset();
    document.getElementById("checkout").hidden = true;

    displayOrderHistory();

    document.getElementById("order-history").scrollIntoView({
        behavior: "smooth"
    });
}

function displayOrderHistory() {
    const orderList = document.getElementById("order-list");

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    if (orders.length === 0) {
        orderList.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    orderList.innerHTML = "";

    orders.forEach(order => {
        let items = "";

        order.items.forEach(item => {
            items += `
                <p>${item.name} × ${item.quantity}
                = ₹${item.price * item.quantity}</p>
            `;
        });

        orderList.innerHTML += `
            <div class="order-card">
                <h3>Order #${order.id}</h3>
                <p><b>Customer:</b> ${order.customer}</p>
                <p><b>Email:</b> ${order.email}</p>
                <p><b>Date:</b> ${order.date}</p>
                ${items}
                <h3>Total: ₹${order.total}</h3>
                <p class="order-status">Order Placed</p>
            </div>
        `;
    });
}

displayOrderHistory();

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    displayCart();
}

function clearCart() {
    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    cart = [];
    displayCart();

    alert("Your cart has been cleared!");
}

// User Registration

function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value;
    const email = document.getElementById("register-email").value;
    const password = document.getElementById("register-password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("This email is already registered!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");

    document.getElementById("register-form").reset();
}

// User Login


function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        document.getElementById("user-message").textContent =
            "Welcome to ShopEase, " + user.name + "!";

        alert("Login successful!");
        displayLoggedUser();

        document.getElementById("login-form").reset();
    } else {
        alert("Invalid email or password!");
    }
}

// User Logout

function logoutUser() {
    localStorage.removeItem("loggedInUser");
    displayLoggedUser();

    document.getElementById("user-message").textContent =
        "Please login to your account.";

    alert("You have logged out successfully!");
}

function displayLoggedUser() {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    const loggedUser = document.getElementById("logged-user");

    if (user) {
        loggedUser.textContent = "Welcome, " + user.name;
    } else {
        loggedUser.textContent = "";
    }
}

displayLoggedUser();
// Wishlist Feature

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(id) {
    const product = products.find(p => p.id === id);

    if (wishlist.includes(id)) {
        alert("Product is already in your wishlist!");
        return;
    }

    wishlist.push(id);

localStorage.setItem("wishlist", JSON.stringify(wishlist));

displayWishlist();

    alert(product.name + " added to your wishlist!");
}

function displayWishlist() {
    const wishlistItems = document.getElementById("wishlist-items");

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    wishlist.forEach(id => {
        const product = products.find(p => p.id === id);

        wishlistItems.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="removeFromWishlist(${product.id})">
                    Remove
                </button>
            </div>
        `;
    });
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(item => item !== id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();
}
// Product Rating and Review Feature

let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

function addReview(event) {
    event.preventDefault();

    const product = document.getElementById("review-product").value;
    const rating = document.getElementById("review-rating").value;
    const reviewText = document.getElementById("review-text").value;

    const review = {
        product: product,
        rating: Number(rating),
        text: reviewText,
        date: new Date().toLocaleDateString()
    };

    reviews.push(review);

    localStorage.setItem("reviews", JSON.stringify(reviews));

    document.getElementById("review-form").reset();

    displayReviews();

    alert("Thank you for your review!");
}

function displayReviews() {
    const reviewList = document.getElementById("review-list");

    reviewList.innerHTML = "";

    if (reviews.length === 0) {
        reviewList.innerHTML = "<p>No reviews yet.</p>";
        return;
    }

    reviews.forEach(review => {
        reviewList.innerHTML += `
            <div class="order-card">
                <h3>${review.product}</h3>
                <p>${"⭐".repeat(review.rating)}</p>
                <p>${review.text}</p>
                <small>${review.date}</small>
            </div>
        `;
    });
}

displayReviews();