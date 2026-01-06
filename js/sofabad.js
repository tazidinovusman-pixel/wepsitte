const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let currentIndex = 0;

function showSlide(index) {
    // Убираем класс active у текущего слайда
    slides[currentIndex].classList.remove('active');
    
    // Вычисляем индекс нового слайда (зацикливаем)
    currentIndex = (index + slides.length) % slides.length;
    
    // Добавляем класс active новому слайду
    slides[currentIndex].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    showSlide(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
    showSlide(currentIndex - 1);
});

// Автоматическое переключение каждые 5 секунд (по желанию)
setInterval(() => {
    showSlide(currentIndex + 1);
}, 5000);

const products = [
    { name: "Avondale Wood Leg Sofa", price: "$2180.00", badge: "Best Sale", img: "../images/w1.png" },
    { name: "Zuma Outdoor Upholstered", price: "$2280.00", badge: "Top Rated", img: "../images/w2.png" },
    { name: "Pershing Leather Curved Chair", price: "$2490.00", badge: "Best Price", img: "../images/w3.png" },
    { name: "Powell Lounge Chair", price: "$5900.00", badge: "Top Rated", img: "../images/w4.png" },
    { name: "Infiniti Swivel Chair", price: "$2990.00", badge: "Best Price", img: "../images/w6.png" },
    { name: "Cerca Striped Grey Sleeper", price: "$3400.00", badge: "Best Sale", img: "../images/w7.png" },
    { name: "Cerca Striped Beige Platform", price: "$2340.00", badge: "Best Sale", img: "../images/w8,png.jpg" },
    { name: "Cerca Striped Emerald Velvet ", price: "$3000.00", badge: "Best Sale", img: "../images/w9,png.jpg" },
    { name: "Cerca Striped Cognac Leather", price: "$4220.00", badge: "Best Sale", img: "../images/w10.png" },
    { name: "Cerca Striped Navy Modern", price: "$3220.00", badge: "Best Sale", img: "../images/w11.png" },
];

const grid = document.getElementById('productGrid');

products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <span class="badge">${product.badge}</span>
        <img src="${product.img}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="price">${product.price}</p>
        </div>`
    ;
    grid.appendChild(card);
});