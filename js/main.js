const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const userBtn = document.getElementById("userBtn");
const userMenu = document.getElementById("userMenu");
const signOutBtn = document.getElementById("signOutBtn");
const welcome = document.getElementById("welcome");

// Mobile menu
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("show");
  menuBtn.classList.toggle("active");
});

// User dropdown
userBtn.addEventListener("click", function () {
  userMenu.classList.toggle("show");
});

// Sign out
signOutBtn.addEventListener("click", function () {
  localStorage.removeItem("signedIn");
  sessionStorage.removeItem("signedIn");
  window.location.href = "index.html";
});

// Close when clicking outside
document.addEventListener("click", function (e) {
  if (!e.target.closest(".header")) {
    nav.classList.remove("show");
    menuBtn.classList.remove("active");
  }
  if (!e.target.closest(".header-user")) {
    userMenu.classList.remove("show");
  }

  // Empty links should not jump to the top
  if (e.target.closest('a[href="#"]')) {
    e.preventDefault();
  }
});

// Welcome card after sign in
if (welcome && sessionStorage.getItem("showWelcome")) {
  sessionStorage.removeItem("showWelcome");

  setTimeout(function () {
    welcome.showModal();
    welcome.focus();
  }, 500);
}

if (welcome) {
  document.getElementById("welcomeBtn").addEventListener("click", function () {
    welcome.close();
  });

  // Click on the dark background
  welcome.addEventListener("click", function (e) {
    if (e.target === welcome) {
      welcome.close();
    }
  });
}
