const products = [
    {
        name: "Sneakers",
        price: 2500,
        quantity: 10,
        image: "images/sneakers.jpg",
        condition: "Good — light sole wear",
        size: "UK 9 / EU 43"
    },
    {
        name: "Backpacks",
        price: 1500,
        quantity: 5,
        image: "images/backpack.jpg",
        condition: "Very good — one inner pocket stitch",
        size: "28L"
    },
    {
        name: "Jackets",
        price: 800,
        quantity: 3,
        image: "images/jacket.jpg",
        condition: "Vintage — faded label",
        size: "M — boxy fit"
    }
];

const container =
document.getElementById("product-container");

products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("role", "listitem");

    card.innerHTML = `<div class="card-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" width="400" height="400">
        <span class="card-badge">Pre-loved</span>
    </div>
    <div class="card-body">
        <h2>${product.name}</h2>
        <p class="card-meta"><span class="card-size">${product.size}</span></p>
        <p class="card-condition">${product.condition}</p>
        <p class="card-price">KES ${product.price.toLocaleString("en-KE")}</p>
        <p class="card-stock">Only ${product.quantity} left in the rack</p>
        <button type="button" class="btn-order">Order now</button>
    </div>
    `;

    container.appendChild(card);
});
