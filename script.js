let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = container.querySelectorAll('.list .item');
let indicator = document.querySelector('.indicators');
let dots = indicator.querySelectorAll('ul li');
let numberDisplay = indicator.querySelector('.number');

let active = 0;
let firstPosition = 0;
let lastPosition = items.length - 1;

function updateSlide(index) {
    items.forEach(item => item.classList.remove('active'));
    items[index].classList.add('active');


    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');

    numberDisplay.textContent = (index + 1).toString().padStart(2, '0');
}

nextButton.onclick = () => {
    active = active + 1 > lastPosition ? 0 : active + 1;
    updateSlide(active);
}

prevButton.onclick = () => {
    active = active - 1 < firstPosition ? lastPosition : active - 1;
    updateSlide(active);
}
