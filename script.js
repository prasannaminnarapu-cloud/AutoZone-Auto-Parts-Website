
/* =========================================
   AUTOZONE - PRODUCT DATA
========================================= */

const products = [
    {
        id: 1,
        name: "Engine Oil Filter",
        category: "Engine Parts",
        price: 450,
        brand: "Maruti Suzuki",
        model: "Swift",
        years: [2023, 2024, 2025, 2026],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG"
    },
    {
        id: 2,
        name: "Brake Disc",
        category: "Brakes & Tires",
        price: 1200,
        brand: "Hyundai",
        model: "i20",
        years: [2023, 2024, 2025],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/RotorParts.jpg"
    },
    {
        id: 3,
        name: "Car Battery",
        category: "Lighting & Electrical",
        price: 3500,
        brand: "Tata",
        model: "Nexon",
        years: [2023, 2024, 2025, 2026],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Photo-CarBattery.jpg"
    },
    {
        id: 4,
        name: "Car Floor Mats",
        category: "Accessories",
        price: 800,
        brand: "Honda",
        model: "City",
        years: [2023, 2024, 2025],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fitted-rubber-car-mats-image.jpg"
    },
    {
        id: 5,
        name: "Spark Plug",
        category: "Engine Parts",
        price: 300,
        brand: "Maruti Suzuki",
        model: "Baleno",
        years: [2023, 2024, 2025, 2026],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/SparkPlug.jpg"
    },
    {
        id: 6,
        name: "Car Tire",
        category: "Brakes & Tires",
        price: 2500,
        brand: "Toyota",
        model: "Innova",
        years: [2023, 2024, 2025, 2026],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Car_tires.jpg"
    },
    {
        id: 7,
        name: "LED Headlight",
        category: "Lighting & Electrical",
        price: 1500,
        brand: "Hyundai",
        model: "i20",
        years: [2023, 2024, 2025],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Headlamp.jpg"
    },
    {
        id: 8,
        name: "Seat Cover",
        category: "Accessories",
        price: 1800,
        brand: "Maruti Suzuki",
        model: "Baleno",
        years: [2023, 2024, 2025, 2026],
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Car-seat-cover.png"
    },
    {
        id: 9,
        name: "Air Filter",
        category: "Engine Parts",
        price: 550,
        brand: "Maruti Suzuki",
        model: "Swift",
        years: [2023, 2024, 2025, 2026],
        image: "https://images.tcdn.com.br/img/img_prod/670499/filtro_ar_hyundai_accent_1_3_1_5_2000_a_2005_accent_1_6_2_0_2_2_2002_a_2005_acento_1_3_1_5_1_6_2000__28542_2_ecdc3c6027cdc1b2149b73ca626b1b2d.jpg"
    },
    {
        id: 10,
        name: "Brake Pads",
        category: "Brakes & Tires",
        price: 900,
        brand: "Hyundai",
        model: "i20",
        years: [2023, 2024, 2025],
        image: "https://exhibitorsearch.messefrankfurt.com/images/original/product_pictures/10000007202401/374124/1721705158819_2860351406.jpg"
    },
    {
        id: 11,
        name: "Car Horn",
        category: "Lighting & Electrical",
        price: 650,
        brand: "Tata",
        model: "Nexon",
        years: [2023, 2024, 2025, 2026],
        image: "https://image.made-in-china.com/2f0j00DaEcQSgrFtuK/Exterior-Auto-Spare-Parts-Car-Horns-Motorcycle-Waterproof-Snail-Electric-Air-Horn.jpg"
    },
    {
        id: 12,
        name: "Steering Wheel Cover",
        category: "Accessories",
        price: 700,
        brand: "Honda",
        model: "City",
        years: [2023, 2024, 2025],
        image: "https://cdn.vergleich.org/v2/comparison-tables/tonzack-lenkradbezug.jpg"
    }
];


/* =========================================
   LOCAL STORAGE HELPERS
========================================= */

function getStoredData(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveStoredData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


/* =========================================
   IMAGE FALLBACK
========================================= */

function imageFallback(img) {
    img.onerror = null;

    const productName = encodeURIComponent(
        img.alt || "AutoZone Product"
    );

    img.src = `https://placehold.co/600x420/f1f4f7/142d46?text=${productName}`;

    img.style.objectFit = "contain";
    img.style.backgroundColor = "#f1f4f7";
}


/* =========================================
   PRODUCT DISPLAY
========================================= */

let currentProducts = [...products];

function displayProducts(productList) {
    const container = document.getElementById("product-list");
    const noResults = document.getElementById("no-results");

    container.innerHTML = "";

    if (productList.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    const wishlist = getStoredData("autozone-wishlist", []);

    productList.forEach(function(product) {
        const isSaved = wishlist.some(function(item) {
            return item.id === product.id;
        });

        container.innerHTML += `
            <div class="product-card">

                <div class="product-card-image">

                    <img
                        loading="lazy"
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="imageFallback(this)"
                    >

                    <button
                        class="product-details-arrow"
                        type="button"
                        title="View Product Details"
                        aria-label="View details for ${product.name}"
                        onmouseenter="showProductDetails(${product.id})"
                        onclick="showProductDetails(${product.id})"
                    >
                        →
                    </button>

                </div>

                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>

                <p>Compatible with: ${product.brand} ${product.model}</p>

                <p class="price">₹${product.price}</p>

                <button onclick="showProductDetails(${product.id})">
                    View Details
                </button>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="toggleWishlist(${product.id})">
                    ${isSaved ? "❤️ Remove Wishlist" : "♡ Add to Wishlist"}
                </button>

            </div>
        `;
    });
}


/* =========================================
   PRODUCT DETAILS POPUP
========================================= */

function showProductDetails(productId) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    document.getElementById("product-details").innerHTML = `
        <img
            loading="lazy"
            src="${product.image}"
            alt="${product.name}"
            onerror="imageFallback(this)"
        >

        <h2>${product.name}</h2>

        <p>Category: ${product.category}</p>

        <p>Brand: ${product.brand}</p>

        <p>Compatible Model: ${product.model}</p>

        <p>Available Years: ${product.years.join(", ")}</p>

        <h3>Price: ₹${product.price}</h3>

        <button onclick="addToCart(${product.id})">
            Add to Cart
        </button>

        <button onclick="toggleWishlist(${product.id})">
            Add to Wishlist ❤️
        </button>
    `;

    document.getElementById("product-modal").style.display = "flex";
}

function closeProductDetails() {
    document.getElementById("product-modal").style.display = "none";
}


/* =========================================
   SEARCH AND PRICE FILTER
========================================= */

function searchProducts() {
    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const category = document.getElementById("category-filter").value;
    const brand = document.getElementById("brand-filter").value;

    const minPrice = document.getElementById("min-price").value;
    const maxPrice = document.getElementById("max-price").value;

    const minimum = minPrice === "" ? 0 : Number(minPrice);
    const maximum = maxPrice === "" ? Infinity : Number(maxPrice);

    if (
        !Number.isFinite(minimum) ||
        minimum < 0 ||
        (maxPrice !== "" && (!Number.isFinite(maximum) || maximum < 0)) ||
        minimum > maximum
    ) {
        alert("Please enter a valid price range.");
        return;
    }

    currentProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.brand.toLowerCase().includes(searchValue) ||
            product.model.toLowerCase().includes(searchValue);

        const matchesCategory =
            category === "" || product.category === category;

        const matchesBrand =
            brand === "" || product.brand === brand;

        const matchesPrice =
            product.price >= minimum && product.price <= maximum;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesBrand &&
            matchesPrice
        );
    });

    displayProducts(currentProducts);
}

function resetProducts() {
    document.getElementById("searchInput").value = "";
    document.getElementById("category-filter").value = "";
    document.getElementById("brand-filter").value = "";
    document.getElementById("min-price").value = "";
    document.getElementById("max-price").value = "";

    currentProducts = [...products];

    displayProducts(currentProducts);
}

document.getElementById("searchInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchProducts();
    }
});


/* =========================================
   CATEGORY FILTER
========================================= */

function filterCategory(category) {
    document.getElementById("category-filter").value = category;

    currentProducts = products.filter(function(product) {
        return product.category === category;
    });

    displayProducts(currentProducts);

    document.getElementById("featured-products").scrollIntoView({
        behavior: "smooth"
    });
}


/* =========================================
   VEHICLE FINDER
========================================= */

const vehicleModels = {
    "Maruti Suzuki": ["Swift", "Baleno"],
    "Hyundai": ["i20"],
    "Tata": ["Nexon"],
    "Honda": ["City"],
    "Toyota": ["Innova"]
};

function updateModels() {
    const brand = document.getElementById("carBrand").value;
    const modelSelect = document.getElementById("carModel");

    modelSelect.innerHTML = '<option value="">Select Model</option>';

    if (brand === "") {
        modelSelect.disabled = true;
        modelSelect.innerHTML = '<option value="">Select Brand First</option>';
        return;
    }

    modelSelect.disabled = false;

    vehicleModels[brand].forEach(function(model) {
        const option = document.createElement("option");
        option.value = model;
        option.textContent = model;
        modelSelect.appendChild(option);
    });
}

function findMyVehicle() {
    const brand = document.getElementById("carBrand").value;
    const model = document.getElementById("carModel").value;
    const year = Number(document.getElementById("carYear").value);
    const result = document.getElementById("vehicle-result");

    if (!brand || !model || !year) {
        result.textContent = "Please select brand, model and year.";
        return;
    }

    currentProducts = products.filter(function(product) {
        return (
            product.brand === brand &&
            product.model === model &&
            product.years.includes(year)
        );
    });

    displayProducts(currentProducts);

    result.textContent = currentProducts.length > 0
        ? "Found " + currentProducts.length + " matching products for your " +
          brand + " " + model + " (" + year + ")."
        : "Sorry! No matching sample products found for this vehicle.";

    document.getElementById("featured-products").scrollIntoView({
        behavior: "smooth"
    });
}


/* =========================================
   SHOPPING CART
========================================= */

let cart = getStoredData("autozone-cart", []);

function saveCart() {
    saveStoredData("autozone-cart", cart);
}

function addToCart(productId, customPrice) {
    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    const selectedPrice =
        customPrice !== undefined ? customPrice : product.price;

    const existingItem = cart.find(function(item) {
        return item.id === productId && item.price === selectedPrice;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            price: selectedPrice,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    displayCart();

    alert(product.name + " added to cart!");
}

function updateCartCount() {
    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    document.getElementById("cart-count").textContent = totalItems;
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalItemsElement = document.getElementById("total-items");
    const cartTotalElement = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add some automotive products to get started.</p>
            </div>
        `;

        totalItemsElement.textContent = 0;
        cartTotalElement.textContent = 0;
        return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(function(item, index) {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img
                    loading="lazy"
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="imageFallback(this)"
                >

                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <strong>${item.quantity}</strong>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button class="remove-btn" onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    totalItemsElement.textContent = totalItems;
    cartTotalElement.textContent = totalPrice;
}

function changeQuantity(index, change) {
    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);

    saveCart();
    updateCartCount();
    displayCart();
}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    document.getElementById("checkout-section").scrollIntoView({
        behavior: "smooth"
    });

    displayCheckoutSummary();
}

function displayCheckoutSummary() {
    const checkoutItems = document.getElementById("checkout-items");

    let total = 0;
    let itemCount = 0;

    checkoutItems.innerHTML = "";

    cart.forEach(function(item) {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        checkoutItems.innerHTML += `
            <p>${item.name} × ${item.quantity} - ₹${item.price * item.quantity}</p>
        `;
    });

    document.getElementById("checkout-item-count").textContent = itemCount;
    document.getElementById("checkout-total").textContent = total;
}


/* =========================================
   PLACE ORDER
========================================= */

function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const city = document.getElementById("customer-city").value.trim();
    const state = document.getElementById("customer-state").value.trim();
    const pin = document.getElementById("customer-pin").value.trim();

    const paymentElement = document.querySelector('input[name="payment"]:checked');

    if (!paymentElement) {
        alert("Please select a payment method.");
        return;
    }

    const payment = paymentElement.value;

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    const itemCount = cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);

    const orders = getStoredData("autozone-orders", []);

    const orderId = "AZ" + Date.now().toString().slice(-8);

    const order = {
        orderId: orderId,
        name: name,
        email: email,
        phone: phone,
        address: address,
        city: city,
        state: state,
        pin: pin,
        payment: payment,
        items: cart.map(function(item) {
            return { ...item };
        }),
        total: total,
        itemCount: itemCount,
        status: "Order Confirmed",
        date: new Date().toLocaleString()
    };

    orders.push(order);
    saveStoredData("autozone-orders", orders);

    document.getElementById("order-success").innerHTML = `
        <div class="order-success-box">
            <h2>🎉 Order Placed Successfully!</h2>

            <p>Thank you for shopping with AutoZone, ${name}.</p>

            <h3>Order ID: ${orderId}</h3>

            <p>Total Items: ${itemCount}</p>

            <p>Total Amount: ₹${total}</p>

            <p>Payment Method: ${payment}</p>

            <p>Order Status: Order Confirmed</p>

            <p>Delivery Address: ${address}, ${city}, ${state} - ${pin}</p>

            <button onclick="document.getElementById('my-account').scrollIntoView({behavior:'smooth'})">
                View My Orders
            </button>
        </div>
    `;

    cart = [];
    saveCart();

    updateCartCount();
    displayCart();

    document.getElementById("checkout-form").reset();

    displayCheckoutSummary();
    displayOrderHistory();
    displayProfile();
    displaySavedVehicles();
}


/* =========================================
   WISHLIST
========================================= */

function toggleWishlist(productId) {
    const wishlist = getStoredData("autozone-wishlist", []);

    const existingIndex = wishlist.findIndex(function(item) {
        return item.id === productId;
    });

    if (existingIndex !== -1) {
        wishlist.splice(existingIndex, 1);
        alert("Product removed from wishlist.");
    } else {
        const product = products.find(function(item) {
            return item.id === productId;
        });

        if (!product) return;

        wishlist.push(product);
        alert("Product added to wishlist!");
    }

    saveStoredData("autozone-wishlist", wishlist);

    displayWishlist();
    displayProducts(currentProducts);
}

function displayWishlist() {
    const container = document.getElementById("wishlist-items");
    const wishlist = getStoredData("autozone-wishlist", []);

    if (wishlist.length === 0) {
        container.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    container.innerHTML = "";

    wishlist.forEach(function(item) {
        container.innerHTML += `
            <div class="wishlist-item">

                <img
                    loading="lazy"
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="imageFallback(this)"
                >

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

                <button onclick="addToCart(${item.id})">
                    Add to Cart
                </button>

                <button onclick="toggleWishlist(${item.id})">
                    Remove ❤️
                </button>

            </div>
        `;
    });
}


/* =========================================
   USER AUTHENTICATION
========================================= */

function getUsers() {
    return getStoredData("autozone-users", []);
}

function getCurrentUser() {
    return getStoredData("autozone-current-user", null);
}

function openAuth() {
    document.getElementById("auth-modal").style.display = "flex";
    showLogin();
}

function closeAuth() {
    document.getElementById("auth-modal").style.display = "none";
}

function showLogin(event) {
    if (event) event.preventDefault();

    document.getElementById("auth-title").textContent = "Welcome to AutoZone";
    document.getElementById("auth-subtitle").textContent = "Login to continue shopping.";

    document.getElementById("login-form").style.display = "block";
    document.getElementById("register-form").style.display = "none";

    document.getElementById("auth-message").textContent = "";
}

function showRegister(event) {
    if (event) event.preventDefault();

    document.getElementById("auth-title").textContent = "Create Your Account";
    document.getElementById("auth-subtitle").textContent = "Register to start shopping.";

    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";

    document.getElementById("auth-message").textContent = "";
}

function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("register-name").value.trim();
    const email = document.getElementById("register-email").value.trim().toLowerCase();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const users = getUsers();

    const existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("An account with this email already exists.");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    saveStoredData("autozone-users", users);

    alert("Registration successful! Please login.");

    document.getElementById("register-form").reset();
    showLogin();

    document.getElementById("login-email").value = email;
}

function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    const users = getUsers();

    const user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (!user) {
        alert("Invalid email or password. Please try again.");
        return;
    }

    saveStoredData("autozone-current-user", {
        name: user.name,
        email: user.email
    });

    alert("Welcome back, " + user.name + "!");

    document.getElementById("login-form").reset();

    closeAuth();
    updateAccountButton();
    displayProfile();
    displayOrderHistory();
    displaySavedVehicles();
}

function logoutUser() {
    localStorage.removeItem("autozone-current-user");

    alert("You have been logged out.");

    updateAccountButton();
    displayProfile();
    displayOrderHistory();
    displaySavedVehicles();
}

function updateAccountButton() {
    const user = getCurrentUser();
    const button = document.querySelector(".account-btn");

    if (!button) return;

    if (user) {
        button.textContent = "Logout";
        button.onclick = logoutUser;
    } else {
        button.textContent = "Login / Register";
        button.onclick = openAuth;
    }
}


/* =========================================
   MY PROFILE
========================================= */

function displayProfile() {
    const user = getCurrentUser();

    document.getElementById("profile-name").textContent =
        user ? user.name : "Please login";

    document.getElementById("profile-email").textContent =
        user ? user.email : "-";
}


/* =========================================
   SAVED VEHICLES
========================================= */

function displaySavedVehicles() {
    const container = document.getElementById("saved-vehicles");
    const vehicles = getStoredData("autozone-vehicles", []);

    container.innerHTML = "";

    if (vehicles.length === 0) {
        container.innerHTML = "<p>No vehicles saved yet.</p>";
        return;
    }

    vehicles.forEach(function(vehicle, index) {
        container.innerHTML += `
            <div class="saved-vehicle">

                <h4>${vehicle.brand} ${vehicle.model}</h4>

                <p>Year: ${vehicle.year}</p>

                <button onclick="removeVehicle(${index})">
                    Remove Vehicle
                </button>

            </div>
        `;
    });
}

function saveVehicle() {
    const brand = document.getElementById("saved-car-brand").value.trim();
    const model = document.getElementById("saved-car-model").value.trim();
    const year = document.getElementById("saved-car-year").value.trim();

    if (!brand || !model || !year) {
        alert("Please enter brand, model and year.");
        return;
    }

    const vehicles = getStoredData("autozone-vehicles", []);

    vehicles.push({
        brand: brand,
        model: model,
        year: year
    });

    saveStoredData("autozone-vehicles", vehicles);

    document.getElementById("saved-car-brand").value = "";
    document.getElementById("saved-car-model").value = "";
    document.getElementById("saved-car-year").value = "";

    displaySavedVehicles();

    alert("Vehicle saved successfully!");
}

function removeVehicle(index) {
    const vehicles = getStoredData("autozone-vehicles", []);

    vehicles.splice(index, 1);

    saveStoredData("autozone-vehicles", vehicles);

    displaySavedVehicles();
}


/* =========================================
   ORDER HISTORY
========================================= */

function displayOrderHistory() {
    const container = document.getElementById("order-history");
    const user = getCurrentUser();
    const orders = getStoredData("autozone-orders", []);

    container.innerHTML = "";

    if (!user) {
        container.innerHTML = "<p>Please login to view your orders.</p>";
        return;
    }

    const userOrders = orders.filter(function(order) {
        return order.email.toLowerCase() === user.email.toLowerCase();
    });

    if (userOrders.length === 0) {
        container.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    userOrders.slice().reverse().forEach(function(order) {
        container.innerHTML += `
            <div class="order-history-item">

                <h4>Order ID: ${order.orderId}</h4>

                <p>Date: ${order.date}</p>

                <p>Items: ${order.itemCount}</p>

                <p>Total: ₹${order.total}</p>

                <p>Status: ${order.status}</p>

                <button onclick="showTracking('${order.orderId}')">
                    View Order Status
                </button>

            </div>
        `;
    });
}


/* =========================================
   ORDER TRACKING
========================================= */

function trackOrder() {
    const orderId = document.getElementById("tracking-order-id").value.trim();

    if (!orderId) {
        alert("Please enter your Order ID.");
        return;
    }

    showTracking(orderId);
}

function showTracking(orderId) {
    const result = document.getElementById("tracking-result");
    const user = getCurrentUser();
    const orders = getStoredData("autozone-orders", []);

    if (!user) {
        result.innerHTML = "<p>Please login to track your order.</p>";
        return;
    }

    const order = orders.find(function(item) {
        return (
            item.orderId.toLowerCase() === orderId.toLowerCase() &&
            item.email.toLowerCase() === user.email.toLowerCase()
        );
    });

    if (!order) {
        result.innerHTML = "<p>Order not found. Please check your Order ID.</p>";
        return;
    }

    result.innerHTML = `
        <div class="tracking-box">

            <h3>Order Tracking</h3>

            <p><strong>Order ID:</strong> ${order.orderId}</p>

            <p><strong>Order Date:</strong> ${order.date}</p>

            <p><strong>Current Status:</strong> ${order.status}</p>

            <div class="tracking-steps">
                <p>✅ Order Confirmed</p>
                <p>⏳ Processing</p>
                <p>⏳ Shipped</p>
                <p>⏳ Delivered</p>
            </div>

            <p>Tracking status is simulated for this project.</p>

        </div>
    `;
}


/* =========================================
   SPECIAL OFFERS
========================================= */

const specialOffers = {
    engine: {
        title: "Engine Care Offer",
        productId: 1,
        description: "Get a discount on our Engine Oil Filter. It helps keep engine oil clean.",
        originalPrice: 450,
        discount: 20,
        validity: "Limited-time offer"
    },

    tyre: {
        title: "Tyre Special",
        productId: 6,
        description: "Upgrade your vehicle with our quality Car Tire.",
        originalPrice: 2500,
        discount: 15,
        validity: "Limited-time offer"
    },

    lighting: {
        title: "Lighting Deals",
        productId: 7,
        description: "Improve visibility with our LED Headlight.",
        originalPrice: 1500,
        discount: 10,
        validity: "Limited-time offer"
    }
};

function showOffer(offerName) {
    const offer = specialOffers[offerName];

    if (!offer) return;

    const product = products.find(function(item) {
        return item.id === offer.productId;
    });

    if (!product) return;

    const discountedPrice =
        offer.originalPrice -
        (offer.originalPrice * offer.discount / 100);

    document.getElementById("offer-details").innerHTML = `
        <div class="offer-product-image">
            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="imageFallback(this)"
            >
        </div>

        <h2>${offer.title}</h2>

        <h3>${product.name}</h3>

        <p>${offer.description}</p>

        <p>
            Original Price:
            <del>₹${offer.originalPrice}</del>
        </p>

        <p class="offer-price">
            Discounted Price: ₹${discountedPrice}
        </p>

        <h3 class="offer-discount">
            ${offer.discount}% OFF
        </h3>

        <p>${offer.validity}</p>

        <button onclick="addToCart(${offer.productId}, ${discountedPrice}); closeOffer();">
            Add Offer to Cart
        </button>
    `;

    document.getElementById("offer-modal").style.display = "flex";
}

function closeOffer() {
    document.getElementById("offer-modal").style.display = "none";
}


/* =========================================
   MODAL CLOSE EVENTS
========================================= */

document.getElementById("offer-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeOffer();
    }
});

document.getElementById("product-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeProductDetails();
    }
});

document.getElementById("auth-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeAuth();
    }
});


/* =========================================
   INITIAL PAGE LOAD
========================================= */

document.addEventListener("DOMContentLoaded", function() {
    displayProducts(products);
    updateCartCount();
    displayCart();
    displayCheckoutSummary();
    displayWishlist();
    updateAccountButton();
    displayProfile();
    displaySavedVehicles();
    displayOrderHistory();

    document.getElementById("register-form").style.display = "none";

    console.log("Welcome to AutoZone!");
});
