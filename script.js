// const carousel = document.querySelector(".carousel");
// const items = document.querySelectorAll(".carousel-item");
// const nextBtn = document.querySelector(".next");
// const prevBtn = document.querySelector(".prev");

// let index = 0;

// function showSlide(i) {
//   index = (i + items.length) % items.length;
//   carousel.style.transform = `translateX(-${index * 100}%)`;
// }

// nextBtn.addEventListener("click", () => showSlide(index + 1));
// prevBtn.addEventListener("click", () => showSlide(index - 1));

// // Auto-slide every 5 seconds
// setInterval(() => showSlide(index + 1), 5000);

const carousel = document.querySelector(".carousel");
const prev = document.querySelector(".carousel-btn.prev");
const next = document.querySelector(".carousel-btn.next");

function scrollAmount(step = 1) {
  const width =
    carousel.querySelector(".carousel-item").getBoundingClientRect().width + 18;
  return width * step;
}

next?.addEventListener("click", () => {
  carousel.scrollBy({ left: scrollAmount(1), behavior: "smooth" });
});

prev?.addEventListener("click", () => {
  carousel.scrollBy({ left: -scrollAmount(1), behavior: "smooth" });
});
