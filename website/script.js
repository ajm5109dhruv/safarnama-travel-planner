// ========== 1. DESTINATIONS DATA WITH REAL HD PHOTOS ==========
const destinations = [
  {
    id: 1,
    name: "Jaipur, Rajasthan",
    category: "Heritage",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
    cost: 4500,
    description: "Explore Amer Fort, Hawa Mahal, and vibrant local bazaars in the Pink City."
  },
  {
    id: 2,
    name: "Manali, Himachal",
    category: "Mountains",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
    cost: 6500,
    description: "Snow-capped peaks, Solang Valley adventures, and cozy riverside cafes."
  },
  {
    id: 3,
    name: "Goa Beaches",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80",
    cost: 7000,
    description: "Golden beaches, sunset cruises, Portuguese heritage, and coastal seafood."
  },
  {
    id: 4,
    name: "Varanasi, Uttar Pradesh",
    category: "Spiritual",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80",
    cost: 3500,
    description: "Experience the sacred Ganga Aarti, sunrise boat rides, and ancient ghats."
  },
  {
    id: 5,
    name: "Munnar, Kerala",
    category: "Mountains",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
    cost: 5500,
    description: "Lush green tea plantations, misty hills, and serene waterfalls."
  },
  {
    id: 6,
    name: "Udaipur, Rajasthan",
    category: "Heritage",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80",
    cost: 5000,
    description: "Romantic boat rides on Lake Pichola and grand royal palaces."
  }
];

// ========== 2. INITIAL ITINERARY & REVIEWS DATA ==========
let itinerary = [
  { id: 101, city: "Jaipur, Rajasthan", day: 1, activity: "Amer Fort & Jal Mahal Sightseeing", cost: 2500 },
  { id: 102, city: "Jaipur, Rajasthan", day: 2, activity: "Hawa Mahal & Johari Bazaar Walk", cost: 2000 }
];

let reviews = [
  {
    name: "Ananya Sharma",
    destination: "Manali, Himachal",
    rating: 5,
    comment: "SafarNama made organizing our 4-day Manali trip super easy! The live budget tracker kept all our expenses clear."
  },
  {
    name: "Rohan Mehta",
    destination: "Jaipur, Rajasthan",
    rating: 5,
    comment: "Clean interface and very practical day-by-day planner. Loved adding destinations directly from the Explore tab."
  },
  {
    name: "Priya Nair",
    destination: "Munnar, Kerala",
    rating: 4,
    comment: "Great tool for family vacation planning. Would love to see hotel checklist options in future updates!"
  }
];

let selectedStarRating = 5;

// ========== 3. NAVIGATION FUNCTION ==========
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById("page-" + pageId).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("data-page") === pageId) {
      link.classList.add("active");
    }
  });

  window.scrollTo(0, 0);
}

// ========== 4. RENDER DESTINATION CARDS ==========
function createDestinationCard(item) {
  return `
    <div class="trip-card">
      <div class="trip-banner">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="trip-body">
        <span class="trip-tag">${item.category}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="trip-footer">
          <span class="trip-price">₹${item.cost.toLocaleString("en-IN")}</span>
          <button class="btn btn-primary" onclick="quickAddTrip('${item.name}', ${item.cost})">+ Add to Planner</button>
        </div>
      </div>
    </div>
  `;
}

function renderDestinations(category = "All") {
  const homeGrid = document.getElementById("homeFeaturedGrid");
  homeGrid.innerHTML = destinations.slice(0, 3).map(createDestinationCard).join("");

  const filtered = category === "All"
    ? destinations
    : destinations.filter(d => d.category === category);

  const exploreGrid = document.getElementById("exploreGrid");
  exploreGrid.innerHTML = filtered.map(createDestinationCard).join("");
}

function filterTrips(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderDestinations(category);
}

// ========== 5. PLANNER FUNCTIONS ==========
function quickAddTrip(cityName, estimatedCost) {
  const nextDay = itinerary.length + 1;
  itinerary.push({
    id: Date.now(),
    city: cityName,
    day: nextDay,
    activity: "Full Day Sightseeing & Local Exploration",
    cost: estimatedCost
  });
  renderItinerary();
  showToast(`${cityName} added to your itinerary!`);
}

function addActivity(event) {
  event.preventDefault();
  const city = document.getElementById("planCity").value.trim();
  const day = parseInt(document.getElementById("planDay").value);
  const cost = parseInt(document.getElementById("planCost").value);
  const activity = document.getElementById("planActivity").value.trim();

  itinerary.push({
    id: Date.now(),
    city,
    day,
    activity,
    cost
  });

  event.target.reset();
  document.getElementById("planDay").value = itinerary.length + 1;
  renderItinerary();
  showToast("New activity added to your itinerary!");
}

function deleteActivity(id) {
  itinerary = itinerary.filter(item => item.id !== id);
  renderItinerary();
  showToast("Activity removed from itinerary.");
}

function clearItinerary() {
  if (itinerary.length === 0) {
    showToast("Your itinerary is already empty.");
    return;
  }
  itinerary = [];
  renderItinerary();
  showToast("Itinerary cleared successfully!");
}

function renderItinerary() {
  const listContainer = document.getElementById("itineraryList");
  const planCount = document.getElementById("planCount");
  const totalBudgetEl = document.getElementById("totalBudget");

  planCount.innerText = itinerary.length;

  const totalCost = itinerary.reduce((sum, item) => sum + item.cost, 0);
  totalBudgetEl.innerText = `₹${totalCost.toLocaleString("en-IN")}`;

  if (itinerary.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <p>Your itinerary is currently empty. Add an activity on the left or explore destinations to start planning!</p>
      </div>
    `;
    return;
  }

  const sorted = [...itinerary].sort((a, b) => a.day - b.day);

  listContainer.innerHTML = sorted.map(item => `
    <div class="plan-item">
      <div>
        <span class="day-badge">Day ${item.day} • ${item.city}</span>
        <h4>${item.activity}</h4>
      </div>
      <div>
        <strong>₹${item.cost.toLocaleString("en-IN")}</strong>
        <button class="btn-delete" onclick="deleteActivity(${item.id})">Remove</button>
      </div>
    </div>
  `).join("");
}

// ========== 6. REVIEWS & FEEDBACK FUNCTIONS ==========
function setRating(rating) {
  selectedStarRating = rating;
  const buttons = document.querySelectorAll(".star-btn");
  buttons.forEach((btn, index) => {
    if (index < rating) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function submitReview(event) {
  event.preventDefault();
  const name = document.getElementById("revName").value.trim();
  const destination = document.getElementById("revDestination").value.trim();
  const comment = document.getElementById("revComment").value.trim();

  reviews.unshift({
    name,
    destination,
    rating: selectedStarRating,
    comment
  });

  event.target.reset();
  setRating(5);
  renderReviews();
  showToast("Thank you! Your review has been published.");
}

function renderReviews() {
  const feed = document.getElementById("reviewsFeed");
  const countEl = document.getElementById("totalReviewsCount");
  const avgEl = document.getElementById("avgRating");

  countEl.innerText = reviews.length;

  const totalStars = reviews.reduce((sum, r) => sum + r.rating, 0);
  const average = (totalStars / reviews.length).toFixed(1);
  avgEl.innerText = `${average} / 5`;

  feed.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div>
          <strong>${r.name}</strong>
          <div class="review-dest">Visited: ${r.destination}</div>
        </div>
        <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      </div>
      <p class="review-text">${r.comment}</p>
    </div>
  `).join("");
}

// ========== 7. AUTHENTICATION & TOAST ==========
function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const pass = document.getElementById("regPass").value;
  const confirmPass = document.getElementById("regConfirmPass").value;

  if (pass !== confirmPass) {
    showToast("Passwords do not match. Please try again.");
    return;
  }

  event.target.reset();
  showToast(`Welcome ${name}! Your account has been created.`);
  showPage("login");
}

function handleLogin(event) {
  event.preventDefault();
  event.target.reset();
  showToast("Signed in successfully! Welcome back to SafarNama.");
  showPage("planner");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// ========== 8. INITIALIZE ON PAGE LOAD ==========
renderDestinations();
renderItinerary();
renderReviews();