new Swiper(".hero", {
  pagination: { el: ".swiper-pagination", clickable: true },
  loop: true,
});

new Swiper(".collection__slider", {
  spaceBetween: 20,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    1440: { slidesPerView: 4 },
    768: { slidesPerView: 2.5 },
    0: { slidesPerView: 1.1 },
  },
});

const form = document.querySelector(".form__body");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you!");
    form.reset();
  });
}

const popup = document.getElementById("popup");
const popupClose = document.querySelector(".popup__close");
const popupSubmit = document.querySelector(".popup__submit");

if (popup && popupClose && popupSubmit) {
  setTimeout(() => (popup.style.display = "flex"), 1000);

  const closePopup = () => (popup.style.display = "none");

  popupClose.addEventListener("click", closePopup);
  popupSubmit.addEventListener("click", closePopup);
}

const colorSets = {
  white: [
    "assets/images/image-1.png",
    "assets/images/image-2.png",
    "assets/images/image-3.png",
    "assets/images/image-4.png",
    "assets/images/image-5.png",
  ],
  black: [
    "assets/images/image-6.png",
    "assets/images/image-7.png",
    "assets/images/image-8.png",
    "assets/images/image-9.png",
    "assets/images/image-10.png",
  ],
  purple: [
    "assets/images/image-11.png",
    "assets/images/image-12.png",
    "assets/images/image-13.png",
    "assets/images/image-14.png",
    "assets/images/image-15.png",
  ],
};

const thumbsContainer = document.querySelector(".spotlight__thumbs");
const mainImage = document.querySelector(".spotlight__image");
const colorButtons = document.querySelectorAll(".spotlight__color");

function updateThumbnails(color) {
  if (!colorSets[color]) return;

  thumbsContainer.innerHTML = "";

  colorSets[color].forEach((src, index) => {
    const btn = document.createElement("button");
    btn.style.backgroundImage = `url(${src})`;
    btn.setAttribute("aria-label", `Thumb ${index + 1}`);
    btn.addEventListener("click", () => {
      mainImage.src = src;
    });

    thumbsContainer.appendChild(btn);
  });

  mainImage.src = colorSets[color][0];
}

colorButtons.forEach((btn) => {
  const color = btn.dataset.color;

  const previewImage = colorSets[color][0];
  btn.style.backgroundImage = `url(${previewImage})`;
  btn.style.backgroundSize = "cover";
  btn.style.backgroundPosition = "center";

  if (color === "white") btn.classList.add("active");

  btn.addEventListener("click", () => {
    colorButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    updateThumbnails(color);
  });
});

updateThumbnails("white");

const sizeButtons = document.querySelectorAll(
  ".spotlight__sizes .spotlight__grid button"
);

sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
