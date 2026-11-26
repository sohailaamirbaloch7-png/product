
// ==============================
// ALL PRODUCTS
// ==============================

const products = [
    {name:"Dental Probe", price:2500, image:"images (2).png"},
    {name:"Dental Forceps", price:3000, image:"images (3).png"},
    {name:"Toothpaste", price:3500, image:"images (4).png"},
    {name:"Teeth Whitening Kit", price:4000, image:"images (5).png"},
    {name:"Dental Mirror", price:4500, image:"images (6).png"},
    {name:"Orthodontic Wax", price:5000, image:"images (8).png"},
    {name:"Interdental Brush", price:5500, image:"images (7).png"},
    {name:"Dental X-Ray Machine", price:6000, image:"images (9).png"},
    {name:"Dental Elevator", price:6500, image:"images (10).png"},
    {name:"Dental Syringe", price:7000, image:"images (11).png"},
    {name:"Dental Curing Light", price:7500, image:"images (12).png"},
    {name:"Dental Cotton Rolls", price:8000, image:"images (13).png"}
];


// ==============================
// LOAD SAVED DATA
// ==============================

function loadData(key, fallback) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data === null ? fallback : data;
    } catch (error) {
        return fallback;
    }
}

let allReviews = loadData("dentalReviews", []);

let cart = loadData("dentalCart", []);

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(allReviews)) allReviews = [];


// ==============================
// HTML ELEMENTS
// ==============================

const productPage = document.getElementById("productPage");
const checkoutPage = document.getElementById("checkoutPage");
const productsContainer = document.getElementById("productsContainer");

const cartCount = document.getElementById("cartCount");
const orderItems = document.getElementById("orderItems");
const totalPrice = document.getElementById("totalPrice");


// ==============================
// SAVE CART
// ==============================

function saveCart() {
    localStorage.setItem("dentalCart", JSON.stringify(cart));
}


// ==============================
// PRICE FORMAT
// ==============================

function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}


// ==============================
// UPDATE CART
// ==============================

function updateCart() {
    cartCount.textContent = `🛒 Cart (${cart.length})`;
    saveCart();
}


// ==============================
// TOAST
// ==============================

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = "✓ " + message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// ==============================
// DISPLAY PRODUCTS
// ==============================

products.forEach((product, index) => {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">

            <h3>${product.name}</h3>

            <p class="price" data-price="${product.price}">
                ${formatPrice(product.price)}
            </p>

            <div class="rating" id="rating-${index}">
                ☆☆☆☆☆
                <span class="rating-text">No ratings yet</span>
            </div>

            <button class="add-cart">Add To Cart</button>

            <button class="buy-now">Buy Now</button>

            <button class="review-btn">
                ★ View Rating & Reviews
            </button>

        </div>
    `;

    productsContainer.appendChild(card);

});


// ==============================
// UPDATE RATINGS
// ==============================

function updateReviews() {

    products.forEach((product, index) => {

        const reviews = allReviews.filter(
            review => Number(review.productId) === index
        );

        const ratingBox = document.getElementById("rating-" + index);

        if (!ratingBox) return;

        if (reviews.length === 0) {
            ratingBox.innerHTML =
                `☆☆☆☆☆ <span class="rating-text">No ratings yet</span>`;
            return;
        }

        const average = reviews.reduce(
            (sum, review) => sum + Number(review.rating), 0
        ) / reviews.length;

        let stars = "";

        for (let i = 1; i <= 5; i++) {
            stars += i <= Math.round(average) ? "★" : "☆";
        }

        ratingBox.innerHTML = `
            ${stars}
            <span class="rating-text">
                ${average.toFixed(1)}/5 (${reviews.length} Reviews)
            </span>
        `;

    });

}


// ==============================
// REVIEW BUTTON
// ==============================

document.querySelectorAll(".product-card").forEach((card, index) => {

    card.querySelector(".review-btn").addEventListener("click", () => {

        window.open("reviews.html?productId=" + index, "_blank");

    });

});


// ==============================
// SHOW ORDER
// ==============================

function showOrder() {

    orderItems.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");
        item.className = "order-item";

        const name = document.createElement("span");
        name.textContent = `${index + 1}. ${product.name}`;

        const price = document.createElement("strong");
        price.textContent = formatPrice(product.price);

        item.append(name, price);
        orderItems.appendChild(item);

    });

    totalPrice.textContent = formatPrice(total);

}


// ==============================
// PAGE NAVIGATION
// ==============================

function showProducts() {

    productPage.classList.remove("hidden");
    checkoutPage.classList.add("hidden");

    window.scrollTo(0, 0);

}

function openCheckout() {

    productPage.classList.add("hidden");
    checkoutPage.classList.remove("hidden");

    showOrder();

    window.scrollTo(0, 0);

}


// ==============================
// OPEN CHECKOUT IN NEW TAB
// ==============================

function openCheckoutTab() {

    const url = new URL(window.location.href);

    url.searchParams.set("page", "checkout");

    window.open(url.toString(), "_blank");

}


// ==============================
// ADD TO CART & BUY NOW
// ==============================

document.querySelectorAll(".product-card").forEach((card, index) => {

    const product = products[index];

    // ADD TO CART

    card.querySelector(".add-cart").addEventListener("click", function() {

        cart.push({...product});

        updateCart();

        showToast("Product added to cart successfully!");

    });


    // BUY NOW

    card.querySelector(".buy-now").addEventListener("click", function() {

        cart = [{...product}];

        updateCart();

        openCheckoutTab();

    });

});


// ==============================
// CART BUTTON
// ==============================

cartCount.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    openCheckoutTab();

});


// ==============================
// RESTORE CHECKOUT AFTER REFRESH
// ==============================

const currentPage = new URLSearchParams(
    window.location.search
).get("page");

if (currentPage === "checkout") {

    cart = loadData("dentalCart", []);

    if (cart.length > 0) {
        openCheckout();
    } else {
        showProducts();
    }

} else {

    showProducts();

}


// ==============================
// BACK TO PRODUCTS
// ==============================

document.getElementById("backBtn").addEventListener("click", function() {

    const url = new URL(window.location.href);

    url.searchParams.delete("page");

    window.location.href = url.toString();

});


// ==============================
// BROWSER BACK BUTTON
// ==============================

window.addEventListener("pageshow", function() {

    const page = new URLSearchParams(
        window.location.search
    ).get("page");

    if (page === "checkout") {

        cart = loadData("dentalCart", []);

        if (cart.length > 0) {
            updateCart();
            openCheckout();
        } else {
            showProducts();
        }

    } else {

        showProducts();
        cart = loadData("dentalCart", []);
        updateCart();

    }

});


// ==============================
// PLACE ORDER - WHATSAPP
// ==============================

document.getElementById("checkoutForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    let total = 0;

    let message = "NEW ORDER - BELLEVILLE DENTAL\n\n";

    message += "Customer: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Email: " + email + "\n";
    message += "Address: " + address + "\n";
    message += "Payment: " + payment + "\n\n";

    message += "ORDER DETAILS:\n";

    cart.forEach((product, index) => {

        total += product.price;

        message += `${index + 1}. ${product.name} - ${formatPrice(product.price)}\n`;

    });

    message += "\nTotal: " + formatPrice(total);

    const whatsappNumber = "923001234567";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// ==============================
// INITIALIZE
// ==============================

updateCart();
updateReviews();
