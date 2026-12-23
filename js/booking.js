const bookingForm = document.getElementById("bookingForm");
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const checkinText = document.getElementById("checkinText");
const checkoutText = document.getElementById("checkoutText");
const guestBtn = document.getElementById("guestBtn");
const guestText = document.getElementById("guestText");
const guestBox = document.getElementById("guestBox");
const counters = document.querySelectorAll(".counter");
const isSearchPage = document.body.classList.contains("search-page");

// Show the date in the field
function showDate(input, textBox, placeholder) {
  if (input.value === "") {
    textBox.textContent = placeholder;
    textBox.classList.add("empty");
    return;
  }

  const parts = input.value.split("-");
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  if (isSearchPage) {
    const date = new Date(year, month - 1, day);
    const monthStyle = input === checkin ? "short" : "long";
    const monthName = date.toLocaleDateString("en-US", { month: monthStyle });
    textBox.textContent = monthName + " " + Number(day) + ", " + year;
  } else {
    textBox.textContent = month + "-" + day + "-" + year;
  }

  textBox.classList.remove("empty");
}

function updateDates() {
  checkout.min = checkin.value;

  // Check out can not be before check in
  if (checkin.value && checkout.value && checkout.value < checkin.value) {
    checkout.value = checkin.value;
  }

  showDate(checkin, checkinText, "Check in date");
  showDate(checkout, checkoutText, "Check out date");
}

checkin.addEventListener("change", updateDates);
checkout.addEventListener("change", updateDates);

// Open the calendar from anywhere in the field
checkin.addEventListener("click", function () {
  checkin.showPicker();
});

checkout.addEventListener("click", function () {
  checkout.showPicker();
});

// Guests
function updateGuests() {
  const texts = [];

  counters.forEach(function (counter) {
    const input = counter.querySelector("input");
    counter.querySelector(".count").textContent = input.value;
    counter.querySelector(".minus").disabled = input.value === counter.dataset.min;
    texts.push(input.value + " " + input.name);
  });

  guestText.textContent = texts.join(", ");
  guestText.classList.remove("empty");
}

guestBtn.addEventListener("click", function () {
  guestBox.classList.toggle("show");
  guestBtn.classList.toggle("active");
  updateGuests();
});

counters.forEach(function (counter) {
  const input = counter.querySelector("input");

  counter.querySelector(".minus").addEventListener("click", function () {
    input.value = Number(input.value) - 1;
    updateGuests();
  });

  counter.querySelector(".plus").addEventListener("click", function () {
    input.value = Number(input.value) + 1;
    updateGuests();
  });
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".guests")) {
    guestBox.classList.remove("show");
    guestBtn.classList.remove("active");
  }
});

// Search page: show what the user searched
if (isSearchPage) {
  const params = new URLSearchParams(window.location.search);
  const place = params.get("destination");
  const adult = Number(params.get("adult"));
  const room = Number(params.get("room"));

  if (place) {
    bookingForm.destination.value = place;
    document.getElementById("placeName").textContent = place;
  }
  if (params.has("checkin")) {
    checkin.value = params.get("checkin");
    checkout.value = params.get("checkout");
  }
  if (params.has("adult")) {
    bookingForm.adult.value = adult > 0 ? adult : 1;
    bookingForm.room.value = room > 0 ? room : 1;
  }

  updateGuests();
}

// Update again when the user comes back with the back button
window.addEventListener("pageshow", function () {
  updateDates();

  if (bookingForm.adult.value > 0) {
    updateGuests();
  }
});
