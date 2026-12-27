// Check if the user is signed in
if (localStorage.getItem("signedIn") || sessionStorage.getItem("signedIn")) {
  document.documentElement.classList.add("signed-in");
}
