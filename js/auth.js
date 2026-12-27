const signInForm = document.getElementById("signInForm");
const registerForm = document.getElementById("registerForm");
const passwordForm = document.getElementById("passwordForm");
const forgotForm = document.getElementById("forgotForm");
const userEmail = document.getElementById("userEmail");
const socialBtns = document.querySelectorAll(".social-btn");

// Show error below the input, empty message removes it
function showError(id, message) {
  const input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = message;

  if (message === "") {
    input.parentElement.classList.remove("error");
  } else {
    input.parentElement.classList.add("error");
  }
}

// Remove the error when the user types again
document.querySelectorAll(".field-input").forEach(function (input) {
  input.addEventListener("input", function () {
    showError(input.id, "");
  });
});

function checkEmail() {
  const email = document.getElementById("email").value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showError("email", "Enter your email address");
    return false;
  }
  if (!pattern.test(email)) {
    showError("email", "Enter a valid email address");
    return false;
  }
  return true;
}

function checkNewPassword() {
  const password = document.getElementById("password").value;

  if (password.length < 10) {
    showError("password", "Use at least 10 characters");
    return false;
  }
  if (!/[a-z]/.test(password)) {
    showError("password", "Add a lowercase letter");
    return false;
  }
  if (!/[0-9]/.test(password)) {
    showError("password", "Add a number");
    return false;
  }
  return true;
}

// No backend yet, so sign in is only saved in the browser
function signIn(remember) {
  if (remember) {
    localStorage.setItem("signedIn", "yes");
  } else {
    sessionStorage.setItem("signedIn", "yes");
  }
  sessionStorage.setItem("showWelcome", "yes");
  window.location.href = "index.html";
}

// Show or hide password
document.querySelectorAll(".eye-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const input = btn.parentElement.querySelector("input");

    if (input.type === "password") {
      input.type = "text";
      btn.classList.add("active");
    } else {
      input.type = "password";
      btn.classList.remove("active");
    }
  });
});

// Sign in
if (signInForm) {
  signInForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const emailOk = checkEmail();
    const password = document.getElementById("password").value;

    if (password === "") {
      showError("password", "Enter your password");
    }
    if (emailOk && password !== "") {
      signIn(document.getElementById("remember").checked);
    }
  });
}

// Register
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (checkEmail()) {
      window.location.href = "create-password.html";
    }
  });
}

// Create password
if (passwordForm) {
  passwordForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm").value;

    if (!checkNewPassword()) return;

    if (password !== confirmPassword) {
      showError("confirm", "Passwords do not match");
      return;
    }
    signIn(false);
  });
}

// Forgot password
if (forgotForm) {
  forgotForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (checkEmail()) {
      sessionStorage.setItem("resetEmail", document.getElementById("email").value.trim());
      window.location.href = "check-inbox.html";
    }
  });
}

// Show the email in check inbox page
if (userEmail && sessionStorage.getItem("resetEmail")) {
  userEmail.textContent = sessionStorage.getItem("resetEmail") + ".";
}

// Google and Facebook sign in
socialBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    signIn(false);
  });
});
