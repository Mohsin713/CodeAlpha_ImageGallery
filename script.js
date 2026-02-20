let currentIndex = 0;
let images = document.querySelectorAll('.gallery-item');

function openLightbox(element) {
    document.getElementById('lightbox').style.display = "flex";
    document.getElementById('lightbox-img').src = element.src;
    currentIndex = Array.from(images).indexOf(element);
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    document.getElementById('lightbox-img').src = images[currentIndex].src;
}

/* Filter Function */
function filterImages(category) {
    images.forEach(img => {
        if (category === 'all' || img.classList.contains(category)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
