const filterBtn = document.getElementById("filterBtn");
const filterBox = document.getElementById("filterBox");
const resultList = document.getElementById("resultList");
const resultCount = document.getElementById("resultCount");
const noResult = document.getElementById("noResult");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const propertyName = document.getElementById("propertyName");
const sortSelect = document.getElementById("sort");
const tabs = document.querySelectorAll(".tab");
const rateBtns = document.querySelectorAll(".rate-btn");
const ownBudget = document.getElementById("ownBudget");
const ownBudgetBox = document.getElementById("ownBudgetBox");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");

const firstCards = Array.from(resultList.children);
let cards = Array.from(resultList.children);
let selectedType = "all";
let selectedRating = 0;

// Show or hide filters on mobile
filterBtn.addEventListener("click", function () {
  filterBox.classList.toggle("show");
  filterBtn.textContent = filterBox.classList.contains("show") ? "Hide filters" : "Show filters";
});

function checkBudget(price) {
  if (ownBudget.checked) {
    const min = Number(minPrice.value);
    const max = Number(maxPrice.value);

    if (price < min) return false;
    if (max > 0 && price > max) return false;
    return true;
  }

  const ranges = document.querySelectorAll('input[name="budget"]:checked');
  if (ranges.length === 0) return true;

  let found = false;
  ranges.forEach(function (range) {
    const prices = range.value.split("-");
    if (price >= prices[0] && price <= prices[1]) {
      found = true;
    }
  });
  return found;
}

function checkFeatures(card) {
  const cardFeatures = card.dataset.features.split(" ");
  const selected = document.querySelectorAll('input[name="feature"]:checked');
  let match = true;

  selected.forEach(function (input) {
    if (!cardFeatures.includes(input.value)) {
      match = false;
    }
  });
  return match;
}

// Check one card with all filters
function checkCard(card) {
  const name = card.dataset.name.toLowerCase();
  const searchText = propertyName.value.trim().toLowerCase();

  if (!name.includes(searchText)) return false;
  if (selectedType !== "all" && card.dataset.type !== selectedType) return false;
  if (card.dataset.rating < selectedRating) return false;
  if (!checkBudget(Number(card.dataset.price))) return false;
  if (!checkFeatures(card)) return false;
  return true;
}

function sortCards() {
  const sorted = Array.from(cards);

  if (sortSelect.value === "low") {
    sorted.sort((a, b) => a.dataset.price - b.dataset.price);
  }
  if (sortSelect.value === "high") {
    sorted.sort((a, b) => b.dataset.price - a.dataset.price);
  }
  if (sortSelect.value === "name") {
    sorted.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
  }
  return sorted;
}

function showResults() {
  let count = 0;

  sortCards().forEach(function (card) {
    if (checkCard(card)) {
      card.style.display = "";
      count++;
    } else {
      card.style.display = "none";
    }
    resultList.appendChild(card);
  });

  // 2,582 is the number from the design
  resultCount.textContent = count === cards.length ? "2,582" : count;
  noResult.style.display = count === 0 ? "block" : "none";
  loadMoreBtn.style.display = count === 0 ? "none" : "";
}

propertyName.addEventListener("input", showResults);
sortSelect.addEventListener("change", showResults);
filterBox.addEventListener("input", showResults);

// Tabs
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");
    selectedType = tab.dataset.type;
    showResults();
  });
});

// Rating, click again to remove it
rateBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const isActive = btn.classList.contains("active");

    rateBtns.forEach(function (item) {
      item.classList.remove("active");
    });

    if (isActive) {
      selectedRating = 0;
    } else {
      btn.classList.add("active");
      selectedRating = Number(btn.dataset.rating);
    }
    showResults();
  });
});

// Own budget
function showOwnBudget() {
  ownBudgetBox.style.display = ownBudget.checked ? "grid" : "none";

  document.querySelectorAll('input[name="budget"]').forEach(function (input) {
    input.disabled = ownBudget.checked;
  });
}

ownBudget.addEventListener("change", showOwnBudget);

// Load more, it shows the same hotels again for now
loadMoreBtn.addEventListener("click", function () {
  firstCards.forEach(function (card) {
    cards.push(card.cloneNode(true));
  });
  showResults();
});

// Update again when the user comes back with the back button
window.addEventListener("pageshow", function () {
  showOwnBudget();
  showResults();
});
