const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;

function showSlide(index) {
    // Убираем класс active у текущего слайда
    slides[currentIndex].classList.remove('active');
    
    // Вычисляем индекс следующего слайда
    currentIndex = index;

    // Проверка границ (чтобы листалось по кругу)
    if (currentIndex >= slides.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    // Добавляем класс active новому слайду
    slides[currentIndex].classList.add('active');
}

// События для кнопок
nextBtn.addEventListener('click', () => {
    showSlide(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
    showSlide(currentIndex - 1);
});