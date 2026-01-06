document.querySelectorAll('.tab-link').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
     
        button.classList.add('active');
        console.log('Переключение на категорию:', button.innerText);
    });
});

const products = [
    { name: "sleeper chair", price: "1,353.11 $", img: "../image/mi.png" },
    { name: "sette", price: "1,417.21 $", img: "../image/mio2.png" },
    { name: "chaies langue", price: "2,770,32$", img: "../image/mi3.png" },
    { name: "velvet sofa", price: "1,441.21$", img: "../image/mio4.png" },
    { name: "corner sofa", price: "1852.96 $", img: "../image/mi5.png" },
    { name: "loveseet", price: "3090,44$", img: "../image/mio6.png" },
    { name: "futon sofa", price: "1000,90$", img: "../image/mi7.png" },
    { name: "camelwite", price: "1200.96$", img: "../image/mio8.png" },
    { name: "chesterfield sofa", price: "1952.96$", img: "../image/mio9.png" },
    { name: "lawson", price: "2907.96$", img: "../image/mio10.png" },
    { name: "mid-centruy modern", price: "8991.96$", img: "../image/mio11.png" },
    { name: "sectional", price: "1655.96$", img: "../image/mioo12.png" },
];

const grid = document.getElementById('product-grid');

function renderProducts() {
    products.forEach(item => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <div class="image-holder">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <div class="product-info">
                <h3>${item.name}</h3>
                <p class="price">${item.price}</p>
            </div>`
        ;
        
        grid.appendChild(card);
    });
}

renderProducts();