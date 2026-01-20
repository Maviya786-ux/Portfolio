const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;
let autoSlide; // stores the  interval 

// Show slide+active dot
function showSlide(index) {
  slides.forEach(slide => slide.classList.add("hidden"));
  dots.forEach(dot => dot.classList.remove("bg-white"));
  slides[index].classList.remove("hidden");
  dots[index].classList.add("bg-white");
}
// Start autoplay
function startAutoSlide() {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 2000);
}
//Stop autoplay
function stopAutoSlide() {
  clearInterval(autoSlide);
}


// Next slide
function nextSlide() {
  stopAutoSlide();
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Previous slide
function prevSlide() {
  stopAutoSlide();
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}
//Dot click
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    stopAutoSlide();
    currentIndex = index;
    showSlide(currentIndex);
  });
});
// First slide active by default
showSlide(currentIndex);
// Start slider
showSlide(currentIndex);
startAutoSlide();


// Auto slide every 2 seconds to continue onclick also then we use it
//setInterval(nextSlide, 2000);
