const imgSlider = document.querySelector('.img-slider');
const items = document.querySelectorAll('.item');
const imgItems = document.querySelectorAll('.img-item');
const infoItems = document.querySelectorAll('.info-item');

const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let colors = ['#3674be', '#d26181', '#ceb13d', '#c6414c', '#171f2b', '#50aa61']
let indexSlider = 0;
let index = 0;

const slider = () => {
    imgSlider.style.transform = `rotate(${indexSlider * 60}deg)`;

    items.forEach(item => {
        item.style.transform = `rotate(${indexSlider * -60}deg)`;
    });

    document.querySelector('.img-item.active').classList.remove('active');
    imgItems[index].classList.add('active');

    document.querySelector('.info-item.active').classList.remove('active');
    infoItems[index].classList.add('active');

    document.body.style.background = colors[index]
}

let autoScrollInterval;
let inactivityTimeout;

const startAutoScroll = () => {
    autoScrollInterval = setInterval(() => {
        indexSlider++;
        index++;
        if (index > imgItems.length - 1) {
            index = 0;
        }
        slider();
    }, 3000); // Auto-scroll every 3 seconds
};

const stopAutoScroll = () => {
    clearInterval(autoScrollInterval);
    clearTimeout(inactivityTimeout);
};

const resetInactivityTimer = () => {
    stopAutoScroll();
    inactivityTimeout = setTimeout(startAutoScroll, 5000); // Resume after 5 seconds of inactivity
};

nextBtn.addEventListener('click', () => {
    indexSlider++;
    index++;
    if (index > imgItems.length - 1) {
        index = 0;
    }

    slider();
    resetInactivityTimer();
});

prevBtn.addEventListener('click', () => {
    indexSlider--;
    index--;
    if (index < 0) {
        index = imgItems.length - 1;
    }

    slider();
    resetInactivityTimer();
});

// Mouse drag functionality
let isDragging = false;
let startX = 0;
let currentX = 0;
const carousel = document.querySelector('.carousel');

carousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    resetInactivityTimer();
});

carousel.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    currentX = e.clientX;
    const diff = startX - currentX;
    
    // If drag distance is significant, navigate
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            // Dragged left, move to next
            indexSlider++;
            index++;
            if (index > imgItems.length - 1) {
                index = 0;
            }
        } else {
            // Dragged right, move to prev
            indexSlider--;
            index--;
            if (index < 0) {
                index = imgItems.length - 1;
            }
        }
        slider();
        isDragging = false;
        startX = 0;
    }
});

carousel.addEventListener('mouseup', () => {
    isDragging = false;
});

carousel.addEventListener('mouseleave', () => {
    isDragging = false;
});

// Touch/swipe functionality
let touchStartX = 0;
carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    resetInactivityTimer();
});

carousel.addEventListener('touchmove', (e) => {
    const touchEndX = e.touches[0].clientX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            indexSlider++;
            index++;
            if (index > imgItems.length - 1) {
                index = 0;
            }
        } else {
            indexSlider--;
            index--;
            if (index < 0) {
                index = imgItems.length - 1;
            }
        }
        slider();
        touchStartX = touchEndX;
    }
});

// Start auto-scroll on page load
startAutoScroll();