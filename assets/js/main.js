// Toggle menu mobile
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", function () {
    mobileMenu.classList.toggle("hidden");
  });
}

// Tandai halaman yang sedang dibuka di navbar
const path = window.location.pathname;
const page = path.split("/").pop() || "index.html";
const links = document.querySelectorAll(".nav-item");

for (let i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") === page) {
    links[i].classList.add("nav-active");
  }
}