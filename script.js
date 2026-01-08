// Industries slider
const track1 = document.querySelector(".slider-track");
const items1 = document.querySelectorAll(".industry-item");
const nextBtn1 = document.querySelector(".next");
const prevBtn1 = document.querySelector(".prev");

const itemsPerView1 = 3;
let index1 = 0;
const totalPages1 = Math.ceil(items1.length / itemsPerView1);

function updateSlider1() {
  const itemWidth = items1[0].offsetWidth + 25;
  track1.style.transform = `translateX(-${index1 * itemWidth}px)`;
  prevBtn1.disabled = false;
  nextBtn1.disabled = false;
}

nextBtn1.addEventListener("click", () => {
  const currentPage = Math.floor(index1 / itemsPerView1);
  const nextPage = (currentPage + 1) % totalPages1;
  index1 = nextPage * itemsPerView1;
  updateSlider1();
});

prevBtn1.addEventListener("click", () => {
  const currentPage = Math.floor(index1 / itemsPerView1);
  const prevPage = (currentPage - 1 + totalPages1) % totalPages1;
  index1 = prevPage * itemsPerView1;
  updateSlider1();
});

window.addEventListener("resize", updateSlider1);
updateSlider1();

// Why Choose Us slider
const track2 = document.querySelector(".why-choose-us .slider-track");
const items2 = document.querySelectorAll(".why-choose-us .feature");
const nextBtn2 = document.querySelector(".why-choose-us .next");
const prevBtn2 = document.querySelector(".why-choose-us .prev");

const itemsPerView2 = 3;
let index2 = 0;

function updateSlider2() {
  const itemWidth = items2[0].offsetWidth + 25;
  track2.style.transform = `translateX(-${index2 * itemWidth}px)`;
  prevBtn2.disabled = false;
  nextBtn2.disabled = false;
}

nextBtn2.addEventListener("click", () => {
  index2 = (index2 + 2) % items2.length;
  if (index2 > items2.length - itemsPerView2) {
    index2 = (index2 + 1) % items2.length;
  }
  updateSlider2();
});

prevBtn2.addEventListener("click", () => {
  index2 = (index2 - 2 + items2.length) % items2.length;
  if (index2 > items2.length - itemsPerView2) {
    index2 = (index2 + 1) % items2.length;
  }
  updateSlider2();
});

window.addEventListener("resize", updateSlider2);
updateSlider2();

// Testimonials slider - 2 items per view
const track3 = document.querySelector(".testimonials .slider-track");
const items3 = document.querySelectorAll(".testimonials .Testimonial");
const nextBtn3 = document.querySelector(".testimonials .next");
const prevBtn3 = document.querySelector(".testimonials .prev");

const itemsPerView3 = 2;
let index3 = 0;

function updateSlider3() {
  const itemWidth = items3[0].offsetWidth + 25;
  track3.style.transform = `translateX(-${index3 * itemWidth}px)`;
  prevBtn3.disabled = false;
  nextBtn3.disabled = false;
}

nextBtn3.addEventListener("click", () => {
  if (index3 < items3.length - itemsPerView3) {
    index3 += 1;
  } else {
    index3 = 0;
  }
  updateSlider3();
});

prevBtn3.addEventListener("click", () => {
  if (index3 > 0) {
    index3 -= 1;
  } else {
    index3 = items3.length - itemsPerView3;
  }
  updateSlider3();
});

window.addEventListener("resize", updateSlider3);
updateSlider3();
