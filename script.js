const mobileMenu = document.getElementById("mobile");
const navbar = document.getElementById("navbar");

mobileMenu.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navbar.classList.remove("active");
  }
});
