const restaurants = [
    {
        name: "Burger King",
        image: "images/restaurant1.jpg",
        rating: "4.4 ⭐",
        cuisine: "Burger, Fast Food",
        price: "₹300 for two",
        time: "30 min"
    },
    {
        name: "Pizza Hut",
        image: "images/restaurant2.jpg",
        rating: "4.2 ⭐",
        cuisine: "Pizza, Italian",
        price: "₹500 for two",
        time: "35 min"
    },
    {
        name: "Biryani House",
        image: "images/restaurant3.jpg",
        rating: "4.5 ⭐",
        cuisine: "Biryani, Mughlai",
        price: "₹400 for two",
        time: "25 min"
    },
    {
        name: "Domino's",
        image: "images/restaurant4.jpg",
        rating: "4.1 ⭐",
        cuisine: "Pizza",
        price: "₹350 for two",
        time: "28 min"
    },
    {
        name: "KFC",
        image: "images/restaurant5.jpg",
        rating: "4.3 ⭐",
        cuisine: "Chicken",
        price: "₹450 for two",
        time: "32 min"
    },
    {
        name: "Cake Palace",
        image: "images/restaurant6.jpg",
        rating: "4.6 ⭐",
        cuisine: "Desserts",
        price: "₹250 for two",
        time: "20 min"
    }
];

let currentFood = null;
let qty = 1;
let cart = JSON.parse(localStorage.getItem("zomatoCart")) || [];

function updateCartCount() {
    const cartCountEl = document.getElementById("cartCount");
    if (cartCountEl) {
        const totalItems = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
        cartCountEl.textContent = totalItems;
    }
}

function displayRestaurants(data) {
    const container = document.getElementById("restaurantContainer");
    if (!container) return;

    container.innerHTML = "";

    data.forEach(item => {
        container.innerHTML += `
            <div class="col-lg-4 col-md-6">
                <div class="card restaurant-card h-100">
                    <img src="${item.image}" class="card-img-top" alt="${item.name}">
                    <div class="card-body">
                        <h4>${item.name}</h4>
                        <p>${item.cuisine}</p>
                        <div class="d-flex justify-content-between">
                            <span class="badge bg-success">${item.rating}</span>
                            <span>${item.time}</span>
                        </div>
                        <p class="mt-3 fw-bold">${item.price}</p>
                        <button class="btn btn-danger w-100">Order Now</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function openFood(name, price, image) {
    currentFood = { name, price, image };
    qty = 1;

    const foodNameEl = document.getElementById("foodName");
    const foodPriceEl = document.getElementById("foodPrice");
    const foodImageEl = document.getElementById("foodImage");
    const qtyEl = document.getElementById("qty");

    if (foodNameEl) foodNameEl.textContent = name;
    if (foodPriceEl) foodPriceEl.textContent = price;
    if (foodImageEl) foodImageEl.src = image;
    if (qtyEl) qtyEl.textContent = qty;

    const modalEl = document.getElementById("foodModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    }
}

function increase() {
    qty++;
    const qtyEl = document.getElementById("qty");
    if (qtyEl) qtyEl.textContent = qty;
}

function decrease() {
    if (qty > 1) {
        qty--;
        const qtyEl = document.getElementById("qty");
        if (qtyEl) qtyEl.textContent = qty;
    }
}

function addToCart() {
    if (!currentFood) return;

    const existingItem = cart.find(item => item.name === currentFood.name);

    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ ...currentFood, qty });
    }

    localStorage.setItem("zomatoCart", JSON.stringify(cart));
    updateCartCount();

    const modalEl = document.getElementById("foodModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
        const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        modal.hide();
    }

    alert(`${currentFood.name} added to cart`);
}

function initApp() {
    displayRestaurants(restaurants);

    const search = document.getElementById("searchInput");
    if (search) {
        search.addEventListener("keyup", () => {
            const value = search.value.toLowerCase();
            const filtered = restaurants.filter(item =>
                item.name.toLowerCase().includes(value) ||
                item.cuisine.toLowerCase().includes(value)
            );
            displayRestaurants(filtered);
        });
    }

    const loginBtn = document.getElementById("loginBtn");
    if (loginBtn) {
        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Login Page Coming Soon!");
        });
    }

    const signupBtn = document.getElementById("signupBtn");
    if (signupBtn) {
        signupBtn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Sign Up Page Coming Soon!");
        });
    }

    updateCartCount();
}

document.addEventListener("DOMContentLoaded", initApp);