const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Mobile menu
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("show");
  menuBtn.classList.toggle("active");
});

// Close when clicking outside
document.addEventListener("click", function (e) {
  if (!e.target.closest(".header")) {
    nav.classList.remove("show");
    menuBtn.classList.remove("active");
  }

  // Empty links should not jump to the top
  if (e.target.closest('a[href="#"]')) {
    e.preventDefault();
  }
});
