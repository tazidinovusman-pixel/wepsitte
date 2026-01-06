const products = [
    { name: "Basket with handles", price: "$160", img: "../images/q1.png" },
    { name: "Flower Vase", price: "$170", img: "../images/q2.png" },
    { name: "Deco Accessory", price: "$15", img: "../images/q3.png" },
    { name: "Wall Clock", price: "$110", img: "../images/q19.png" },
    { name: "paper bag", price: "$5", img: "../images/q16.png" },
    { name: "Table lamp", price: "$2430", img: "../images/q20.png" },
    { name: "teddy Bear", price: "$2640", img: "../images/q15.png" },
    { name: "world Globe", price: "$440", img: "../images/q8.png" },
    { name: "knot pillow", price: "$1220", img: "../images/q9.png" },
    { name: "rectangular piloww", price: "$240", img: "../images/q21.png" },
    { name: "storage", price: "$1240", img: "../images/q11.png" },
    { name: "canister with lid", price: "$340", img: "../images/q12.png" },
    // Добавьте еще товаров для второго ряда
];

const grid = document.getElementById('productGrid');

products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
        <div class="product-title">${product.name}</div>
        <div class="product-price">${product.price}</div>
    `;
    grid.appendChild(card);
});