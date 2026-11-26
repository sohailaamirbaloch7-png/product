
// PRODUCTS

const products = [
    {name:"Dental Probe", price:2500},
    {name:"Dental Forceps", price:3000},
    {name:"Toothpaste", price:3500},
    {name:"Teeth Whitening Kit", price:4000},
    {name:"Dental Mirror", price:4500},
    {name:"Orthodontic Wax", price:5000},
    {name:"Interdental Brush", price:5500},
    {name:"Dental X-Ray Machine", price:6000},
    {name:"Dental Elevator", price:6500},
    {name:"Dental Syringe", price:7000},
    {name:"Dental Curing Light", price:7500},
    {name:"Dental Cotton Rolls", price:8000}
];

// GET PRODUCT ID FROM URL

const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("productId"));

if (
    !Number.isInteger(productId) ||
    productId < 0 ||
    productId >= products.length
) {
    document.getElementById("productName").textContent =
        "Product not found";

    document.getElementById("reviewForm").style.display = "none";

    throw new Error("Invalid product ID");
}

// SELECTED PRODUCT

const product = products[productId];

document.getElementById("productName").textContent = product.name;

// LOAD REVIEWS

let allReviews = [];

try {
    allReviews = JSON.parse(
        localStorage.getItem("dentalReviews")
    ) || [];
} catch (error) {
    allReviews = [];
}

// SELECTED STAR

let selectedRating = 0;

const stars = document.querySelectorAll("#starSelection span");

stars.forEach(star => {

    star.addEventListener("click", function() {

        selectedRating = Number(this.dataset.star);

        stars.forEach(item => {

            item.classList.toggle(
                "selected",
                Number(item.dataset.star) <= selectedRating
            );

        });

        document.getElementById("selectedRatingText").textContent =
            selectedRating + " out of 5 stars selected";

    });

});

// DISPLAY RATINGS

function displayReviews() {

    const productReviews = allReviews.filter(
        review => review.productId === productId
    );

    const averageBox = document.getElementById("averageRating");

    const countBox = document.getElementById("ratingCount");

    const reviewsList = document.getElementById("reviewsList");

    if (productReviews.length === 0) {

        averageBox.textContent = "☆☆☆☆☆";

        countBox.textContent = "No ratings yet";

        reviewsList.innerHTML =
            "<p>No reviews yet. Be the first to review!</p>";

        return;
    }

    let total = 0;

    productReviews.forEach(review => {
        total += review.rating;
    });

    const average = total / productReviews.length;

    let starsHTML = "";

    for (let i = 1; i <= 5; i++) {
        starsHTML += i <= Math.round(average) ? "★" : "☆";
    }

    averageBox.textContent = starsHTML;

    countBox.textContent =
        average.toFixed(1) + "/5 (" +
        productReviews.length + " Reviews)";

    reviewsList.innerHTML = "";

    productReviews.slice().reverse().forEach(review => {

        const box = document.createElement("div");

        box.className = "rating-review-item";

        const name = document.createElement("h3");

        name.textContent = review.name;

        const rating = document.createElement("div");

        rating.className = "rating-review-stars";

        rating.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const message = document.createElement("p");

        message.textContent = review.message;

        box.append(name, rating, message);

        reviewsList.appendChild(box);

    });

}

// SUBMIT REVIEW

document.getElementById("reviewForm").addEventListener(
    "submit",
    function(e) {

        e.preventDefault();

        const name = document.getElementById("reviewName").value.trim();

        const message = document.getElementById("reviewMessage").value.trim();

        if (selectedRating === 0) {

            alert("Please select a star rating!");

            return;
        }

        if (!name || !message) {

            alert("Please fill all details!");

            return;
        }

        allReviews.push({

            productId: productId,

            name: name,

            rating: selectedRating,

            message: message

        });

        localStorage.setItem(
            "dentalReviews",
            JSON.stringify(allReviews)
        );

        alert("Thank you! Your review has been submitted.");

        this.reset();

        selectedRating = 0;

        stars.forEach(star => {
            star.classList.remove("selected");
        });

        document.getElementById("selectedRatingText").textContent =
            "Select your rating";

        displayReviews();

    }
);

// INITIAL DISPLAY

displayReviews();
