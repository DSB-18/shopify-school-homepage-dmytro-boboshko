const heroSwiper = new Swiper(".hero", {
  pagination: { el: ".swiper-pagination", clickable: true },
  loop: true,
});

const collectionSwiper = new Swiper(".collection__slider", {
  slidesPerView: 3,
  spaceBetween: 20,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    768: { slidesPerView: 2.5 },
    0: { slidesPerView: 1.1 },
  },
});

const form = document.querySelector(".form__body");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you!");
  form.reset();
});

const popup = document.getElementById("popup");
const popupClose = document.querySelector(".popup__close");
const popupSubmit = document.querySelector(".popup__submit");

setTimeout(() => (popup.style.display = "flex"), 1000);

popupClose.addEventListener("click", () => (popup.style.display = "none"));
popupSubmit.addEventListener("click", () => (popup.style.display = "none"));
