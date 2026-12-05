const tripForm = document.getElementById("tripForm");
const TRAVEL_AI_ON_HOLD = true;
const report = document.getElementById("tripReport");
const emptyState = document.getElementById("emptyState");
const departureInput = document.getElementById("departureDate");
const returnInput = document.getElementById("returnDate");

const destinations = [
  { name: "Cape Town", country: "South Africa", region: "Africa", interests: ["nature", "food", "culture", "shopping", "adventure", "relaxation"], ideas: { nature: ["Table Mountain", "Kirstenbosch Botanical Garden", "Cape Point"], food: ["Neighbourgoods Market", "Bo-Kaap cooking experiences", "Waterfront restaurants"], culture: ["Robben Island", "Zeitz MOCAA", "Bo-Kaap"], shopping: ["V&A Waterfront", "The Watershed", "Long Street"], adventure: ["Table Mountain trails", "Sea kayaking", "Cape Peninsula day trip"], relaxation: ["Clifton beaches", "Sea Point Promenade", "Kirstenbosch gardens"] } },
  { name: "Marrakech", country: "Morocco", region: "Africa", interests: ["food", "culture", "shopping", "relaxation"], ideas: { food: ["Jemaa el-Fnaa food stalls", "Traditional Moroccan cooking class", "Local mint tea"], culture: ["Bahia Palace", "Medina", "Ben Youssef Madrasa"], shopping: ["Medina souks", "Ensemble Artisanal", "Rahba Kedima"], relaxation: ["Traditional hammam", "Majorelle Garden", "Agafay day trip"] } },
  { name: "Tokyo", country: "Japan", region: "Asia", interests: ["food", "culture", "shopping", "nightlife", "family"], ideas: { food: ["Tsukiji Outer Market", "Ramen alleys", "Depachika food halls"], culture: ["Senso-ji Temple", "Meiji Shrine", "teamLab Planets"], shopping: ["Shibuya", "Harajuku", "Ginza"], nightlife: ["Shinjuku Golden Gai", "Shibuya bars", "Live music in Shimokitazawa"], family: ["Ueno Park museums", "Tokyo Disneyland", "Sumida Aquarium"] } },
  { name: "Paris", country: "France", region: "Europe", interests: ["food", "culture", "shopping", "relaxation", "family"], ideas: { food: ["Marché des Enfants Rouges", "Bakeries in Le Marais", "French cooking class"], culture: ["Louvre Museum", "Musée d'Orsay", "Sainte-Chapelle"], shopping: ["Le Marais boutiques", "Galeries Lafayette", "Saint-Ouen flea market"], relaxation: ["Luxembourg Gardens", "Canal Saint-Martin", "Seine river walk"], family: ["Cité des Sciences", "Jardin d'Acclimatation", "Natural History Museum"] } },
  { name: "New York City", country: "United States", region: "North America", interests: ["food", "culture", "shopping", "nightlife", "family"], ideas: { food: ["Chelsea Market", "Queens food neighborhoods", "Smorgasburg (seasonal)"], culture: ["The Metropolitan Museum of Art", "Broadway", "National September 11 Memorial"], shopping: ["SoHo", "Fifth Avenue", "Brooklyn Flea (seasonal)"], nightlife: ["Live music in the East Village", "Brooklyn venues", "Comedy clubs"], family: ["American Museum of Natural History", "Central Park", "New York Transit Museum"] } },
  { name: "London", country: "United Kingdom", region: "Europe", interests: ["food", "culture", "shopping", "nightlife", "family"], ideas: { food: ["Borough Market", "Brick Lane", "Southbank food spots"], culture: ["British Museum", "Tate Modern", "West End theatre"], shopping: ["Covent Garden", "Portobello Road Market", "Oxford Street"], nightlife: ["Shoreditch venues", "Soho theatres and bars", "Camden live music"], family: ["Natural History Museum", "Science Museum", "London Transport Museum"] } },
  { name: "Bali", country: "Indonesia", region: "Asia", interests: ["nature", "food", "adventure", "relaxation", "culture"], ideas: { nature: ["Tegallalang rice terraces", "Sekumpul Waterfall", "Mount Batur sunrise (guided)"], food: ["Ubud food market", "Balinese cooking class", "Local warungs"], adventure: ["White-water rafting", "Snorkelling day trip", "Guided Mount Batur hike"], relaxation: ["Sanur beaches", "Ubud spa day", "Nusa Dua coast"], culture: ["Uluwatu Temple", "Ubud Palace", "Traditional dance performance"] } },
  { name: "Dubai", country: "United Arab Emirates", region: "Asia", interests: ["food", "shopping", "adventure", "family", "culture"], ideas: { food: ["Old Dubai food tour", "Al Seef restaurants", "Global Village (seasonal)"], shopping: ["Dubai Mall", "Gold Souk", "City Walk"], adventure: ["Desert safari with a licensed operator", "Indoor skiing", "Kayaking"], family: ["Dubai Aquarium", "Museum of the Future", "Aquaventure Waterpark"], culture: ["Al Fahidi Historical Neighbourhood", "Jumeirah Mosque tour", "Etihad Museum"] } },
  { name: "Rome", country: "Italy", region: "Europe", interests: ["food", "culture", "shopping", "family"], ideas: { food: ["Testaccio food market", "Trastevere trattorias", "Pasta-making class"], culture: ["Colosseum", "Vatican Museums", "Roman Forum"], shopping: ["Via del Corso", "Monti boutiques", "Campo de' Fiori market"], family: ["Explora children's museum", "Villa Borghese gardens", "Gladiator school"] } },
  { name: "Queenstown", country: "New Zealand", region: "Oceania", interests: ["nature", "adventure", "food", "relaxation"], ideas: { nature: ["Lake Wakatipu", "Queenstown Gardens", "Glenorchy day trip"], adventure: ["Gondola and luge", "Jet boating", "Guided hiking"], food: ["Queenstown markets", "Central Otago wine region tours", "Local bakeries"], relaxation: ["Onsen Hot Pools", "Lakefront walk", "Arrowtown day trip"] } },
  { name: "Rio de Janeiro", country: "Brazil", region: "South America", interests: ["nature", "food", "culture", "relaxation", "nightlife"], ideas: { nature: ["Tijuca National Park", "Sugarloaf Mountain", "Botanical Garden"], food: ["Feira de São Cristóvão", "Local churrascarias", "Neighborhood juice bars"], culture: ["Museum of Tomorrow", "Selarón Steps", "Samba school visit"], relaxation: ["Ipanema beach", "Copacabana promenade", "Parque Lage"], nightlife: ["Lapa music venues", "Live samba with a local guide", "Botafogo bars"] } },
  { name: "Thohoyandou", country: "South Africa", region: "Africa", interests: ["nature", "culture", "food"], ideas: { nature: ["Phiphidi Waterfalls", "Nandoni Dam", "Local nature reserves"], culture: ["Thavhani Mall area", "Local Venda cultural experiences", "Thohoyandou Stadium (check event schedule)"], food: ["Mchana", "Local Venda cuisine", "KFC"] } }
];

const rates = {
  budget: { stay: 550, food: 280, activities: 220, local: 160, label: "value" },
  standard: { stay: 1300, food: 650, activities: 520, local: 320, label: "balanced" },
  luxury: { stay: 3300, food: 1450, activities: 1100, local: 650, label: "comfort" }
};
const interestLabels = { food: "Food", nature: "Nature", shopping: "Shopping", culture: "Culture", adventure: "Adventure", relaxation: "Relaxation", nightlife: "Nightlife", family: "Family-friendly" };
const checklistItems = {
  before: ["Check passport expiry and entry requirements", "Review health and vaccination advice", "Arrange travel insurance", "Confirm flights, stays and transfer details", "Tell your bank about travel plans", "Share itinerary with someone you trust"],
  during: ["Keep ID and emergency contacts accessible", "Use official transport and licensed guides", "Keep a backup payment method separate", "Save key addresses for offline access", "Check local alerts and weather", "Keep receipts and booking references"]
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function formatMoney(amount) { return `R${Math.round(amount).toLocaleString("en-ZA")}`; }
function formatDate(value) {
  return new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
function list(items) { return `<ul>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`; }
function citySlug(value) { return value.trim().replace(/\s+/g, " "); }
function makeSearchUrl(base, query) { return `${base}?q=${encodeURIComponent(query)}`; }

// Give travellers a useful starting directory and card shortcuts.
const datalist = document.getElementById("destinations");
datalist.innerHTML = destinations.map(place => `<option value="${escapeHtml(place.name)}"></option>`).join("");
document.getElementById("destinationGrid").innerHTML = destinations.slice(0, 8).map((place, index) => `
  <button class="destination-card" type="button" data-destination="${escapeHtml(place.name)}">
    <span class="destination-index">0${index + 1} · ${escapeHtml(place.region)}</span><strong>${escapeHtml(place.name)}</strong><span class="destination-country">${escapeHtml(place.country)}</span>
    <span class="destination-tags">${place.interests.slice(0, 3).map(tag => `<i>${escapeHtml(interestLabels[tag])}</i>`).join("")}</span>
  </button>`).join("");
document.querySelectorAll(".destination-card").forEach(card => card.addEventListener("click", () => {
  document.getElementById("destination").value = card.dataset.destination;
  document.querySelectorAll('input[name="interests"]').forEach(input => input.checked = destinations.find(place => place.name === card.dataset.destination).interests.includes(input.value));
  document.getElementById("plan").scrollIntoView({ behavior: "smooth" });
  document.getElementById("budget").focus({ preventScroll: true });
}));

const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
departureInput.min = localToday;
returnInput.min = localToday;
departureInput.addEventListener("change", () => {
  returnInput.min = departureInput.value || localToday;
  if (returnInput.value && returnInput.value <= departureInput.value) returnInput.value = "";
  returnInput.setCustomValidity("");
});
returnInput.addEventListener("change", () => {
  returnInput.setCustomValidity(returnInput.value && departureInput.value && returnInput.value <= departureInput.value
    ? "Choose a return date after your departure date."
    : "");
});

function renderChecklist(group, mountId) {
  const mount = document.getElementById(mountId);
  const storageKey = `travel-guide-checklist-${group}`;
  let checked = {};
  try { checked = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { checked = {}; }
  mount.innerHTML = checklistItems[group].map((label, index) => {
    const id = `${group}-item-${index}`;
    return `<label class="check-row"><input id="${id}" type="checkbox" ${checked[index] ? "checked" : ""}><span>${escapeHtml(label)}</span></label>`;
  }).join("");
  mount.querySelectorAll("input").forEach((input, index) => input.addEventListener("change", () => {
    checked[index] = input.checked;
    try { localStorage.setItem(storageKey, JSON.stringify(checked)); } catch { /* Checklist still works for this page view. */ }
  }));
}
renderChecklist("before", "beforeChecklist");
renderChecklist("during", "duringChecklist");

function bookingLinks(origin, destination, departure, returning, travelers, rooms) {
  const flightQuery = origin ? `Flights from ${origin} to ${destination} ${departure} for ${travelers} travellers` : `Flights to ${destination} ${departure} for ${travelers} travellers`;
  const hotelQuery = `Hotels in ${destination} check in ${departure} check out ${returning} ${rooms} rooms ${travelers} guests`;
  const mapQuery = `Things to do in ${destination}`;
  return {
    flight: makeSearchUrl("https://www.google.com/travel/flights", flightQuery),
    hotel: makeSearchUrl("https://www.google.com/travel/search", hotelQuery),
    map: makeSearchUrl("https://www.google.com/maps/search/", mapQuery)
  };
}

function readOfflineCard() {
  try { return JSON.parse(localStorage.getItem("travel-guide-offline-card") || "{}"); }
  catch { return {}; }
}
function persistOfflineCard(card) {
  try {
    localStorage.setItem("travel-guide-offline-card", JSON.stringify(card));
    return true;
  } catch {
    document.getElementById("offlineStatus").textContent = "Could not save here. Check your browser storage settings or download a copy instead.";
    return false;
  }
}
function offlineCardText(card) {
  const trip = card.trip || {};
  return [
    "TRAVEL GUIDE AI — OFFLINE TRIP CARD",
    "",
    trip.destination ? `Destination: ${trip.destination}` : "Destination: (not added)",
    trip.dates ? `Dates: ${trip.dates}` : "",
    trip.travelers ? `Travellers: ${trip.travelers}` : "",
    trip.hotelSearch ? `Hotel search: ${trip.hotelSearch}` : "",
    trip.flightSearch ? `Flight search: ${trip.flightSearch}` : "",
    card.stayAddress ? `Stay address: ${card.stayAddress}` : "Stay address: (not added)",
    card.trustedContact ? `Trusted contact: ${card.trustedContact}` : "Trusted contact: (not added)",
    card.localEmergency ? `Local emergency number: ${card.localEmergency}` : "Emergency number: confirm with an official local source",
    "",
    "Save key documents separately. Confirm bookings and local emergency information with official sources."
  ].filter(Boolean).join("\n");
}
function downloadOfflineCard() {
  const card = readOfflineCard();
  const blob = new Blob([offlineCardText(card)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "travel-offline-card.txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const offlineCard = readOfflineCard();
document.getElementById("stayAddress").value = offlineCard.stayAddress || "";
document.getElementById("trustedContact").value = offlineCard.trustedContact || "";
document.getElementById("localEmergency").value = offlineCard.localEmergency || "";
if (offlineCard.trip?.destination) {
  document.getElementById("offlineStatus").textContent = `Saved trip for ${offlineCard.trip.destination} is available on this device.`;
}
document.getElementById("saveOfflineCard").addEventListener("click", () => {
  const card = readOfflineCard();
  card.stayAddress = document.getElementById("stayAddress").value.trim();
  card.trustedContact = document.getElementById("trustedContact").value.trim();
  card.localEmergency = document.getElementById("localEmergency").value.trim();
  if (persistOfflineCard(card)) document.getElementById("offlineStatus").textContent = "Saved on this device. Download a copy for offline access.";
});
document.getElementById("downloadOfflineCard").addEventListener("click", downloadOfflineCard);
document.getElementById("clearOfflineCard").addEventListener("click", () => {
  if (!window.confirm("Clear this device's saved trip card and checklist?")) return;
  ["travel-guide-offline-card", "travel-guide-checklist-before", "travel-guide-checklist-during"].forEach(key => localStorage.removeItem(key));
  document.getElementById("stayAddress").value = "";
  document.getElementById("trustedContact").value = "";
  document.getElementById("localEmergency").value = "";
  document.querySelectorAll(".checklist input").forEach(input => input.checked = false);
  document.getElementById("offlineStatus").textContent = "Saved trip details and checklist items cleared from this device.";
});

const amountInput = document.getElementById("currencyAmount");
const currencyInput = document.getElementById("currencyCode");
const rateInput = document.getElementById("exchangeRate");
const rateStatus = document.getElementById("conversionResult");
const liveRateButton = document.getElementById("getLiveRate");

function restoreCurrencyRate() {
  try {
    const saved = JSON.parse(localStorage.getItem("travel-guide-last-currency-rate") || "null");
    if (saved && saved.code === currencyInput.value.trim().toUpperCase()) {
      rateInput.value = saved.rate;
      rateInput.dataset.currency = saved.code;
      rateInput.dataset.rateDate = saved.date;
      updateConversion();
    }
  } catch { /* Live lookup can still work when storage is unavailable. */ }
}

currencyInput.addEventListener("input", () => {
  currencyInput.value = currencyInput.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 3);
  if (rateInput.dataset.currency !== currencyInput.value) {
    rateInput.value = "";
    delete rateInput.dataset.currency;
    delete rateInput.dataset.rateDate;
    restoreCurrencyRate();
  }
  updateConversion();
});

liveRateButton.addEventListener("click", async () => {
  const code = currencyInput.value.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(code)) {
    rateStatus.textContent = "Enter a valid 3-letter currency code first.";
    currencyInput.focus();
    return;
  }
  if (code === "ZAR") {
    rateInput.value = "1";
    rateInput.dataset.currency = code;
    rateInput.dataset.rateDate = new Date().toISOString().slice(0, 10);
    updateConversion();
    return;
  }

  liveRateButton.disabled = true;
  liveRateButton.textContent = "Getting rate…";
  rateStatus.textContent = "Looking up the latest published reference rate…";
  try {
    const response = await fetch(`https://api.frankfurter.dev/v2/rate/zar/${encodeURIComponent(code)}`);
    if (!response.ok) throw new Error("Rate unavailable");
    const data = await response.json();
    if (!Number.isFinite(data.rate) || data.quote !== code) throw new Error("Invalid rate");
    rateInput.value = String(data.rate);
    rateInput.dataset.currency = code;
    rateInput.dataset.rateDate = data.date;
    try { localStorage.setItem("travel-guide-last-currency-rate", JSON.stringify({ code, rate: data.rate, date: data.date })); } catch { /* The calculation remains available for this page view. */ }
    updateConversion();
  } catch {
    restoreCurrencyRate();
    if (!rateInput.value) rateStatus.textContent = "Could not load that rate. Check the code or enter a rate manually.";
    else rateStatus.textContent += " Showing the saved reference rate.";
  } finally {
    liveRateButton.disabled = false;
    liveRateButton.textContent = "Get latest rate";
  }
});

function updateConversion() {
  const amount = Number(amountInput.value);
  const rate = Number(rateInput.value);
  const currency = currencyInput.value.trim().toUpperCase() || "foreign currency";
  if (!/^[A-Z]{3}$/.test(currency)) {
    rateStatus.textContent = "Enter a 3-letter currency code to load a reference rate.";
  } else if (!(rate > 0)) {
    rateStatus.textContent = "Select Get latest rate or enter a rate manually.";
  } else if (!(amount > 0)) {
    rateStatus.textContent = "Enter a foreign amount to convert.";
  } else {
    rateStatus.textContent = `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(amount)} ${currency} ≈ ${new Intl.NumberFormat(undefined, { style: "currency", currency: "ZAR" }).format(amount / rate)} · reference rate${rateInput.dataset.rateDate ? ` dated ${rateInput.dataset.rateDate}` : " entered by you"}`;
  }
}
amountInput.addEventListener("input", updateConversion);
rateInput.addEventListener("input", () => {
  delete rateInput.dataset.rateDate;
  updateConversion();
});
restoreCurrencyRate();

tripForm.addEventListener("submit", event => {
  event.preventDefault();
  returnInput.setCustomValidity(returnInput.value && departureInput.value && returnInput.value <= departureInput.value
    ? "Choose a return date after your departure date."
    : "");
  if (!tripForm.reportValidity()) return;
  const destinationInput = citySlug(document.getElementById("destination").value);
  const origin = citySlug(document.getElementById("origin").value);
  const budget = Number(document.getElementById("budget").value);
  const travelers = Number(document.getElementById("travelers").value);
  const rooms = Number(document.getElementById("rooms").value);
  const departure = departureInput.value;
  const returning = returnInput.value;
  const style = tripForm.querySelector('input[name="travelStyle"]:checked')?.value;
  const selected = [...tripForm.querySelectorAll('input[name="interests"]:checked')].map(input => input.value);
  if (!destinationInput || !rates[style] || returning <= departure) return;

  const place = destinations.find(item => item.name.toLowerCase() === destinationInput.toLowerCase());
  const destination = place?.name || destinationInput;
  const nights = Math.round((new Date(`${returning}T00:00:00Z`) - new Date(`${departure}T00:00:00Z`)) / 86400000);
  const days = nights + 1;
  const rate = rates[style];
  const stay = rate.stay * Math.max(1, nights) * rooms;
  const food = rate.food * days * travelers;
  const activities = rate.activities * days * travelers;
  const local = rate.local * days * travelers;
  const estimate = stay + food + activities + local;
  const remaining = budget - estimate;
  const links = bookingLinks(origin, destination, departure, returning, travelers, rooms);

  const matchedInterests = selected.filter(tag => place?.ideas[tag]?.length);
  const ideas = matchedInterests.length
    ? matchedInterests.map(tag => `<div class="idea-group"><h4>${escapeHtml(interestLabels[tag])}</h4>${list(place.ideas[tag])}</div>`).join("")
    : place
      ? `<p class="muted">Choose interests above to tailor your suggestions, or use the map search below to explore the area.</p>`
      : `<p class="muted">This destination isn’t in our starter guide yet. Search a live map for nearby attractions, food, nature and shopping ideas.</p>`;
  const advice = [];
  if (remaining >= 0) advice.push(`About <strong>${formatMoney(remaining)}</strong> remains from your budget, before flights and other costs.`);
  else advice.push(`The planning estimate is <strong>${formatMoney(Math.abs(remaining))}</strong> above your budget, before flights. Try fewer nights or a lower-cost style.`);
  if (!origin) advice.push("Add a departure city next time to prefill your flight search.");
  if (travelers >= 5) advice.push("Check group rates and room occupancy limits with providers.");
  advice.push("Check visa and entry rules for every passport in your group, including transit stops.");

  emptyState.hidden = true;
  report.hidden = false;
  report.innerHTML = `
    <div class="report-destination"><span>${escapeHtml(place?.country || "YOUR DESTINATION")}</span><h2>${escapeHtml(destination)}</h2><p>${formatDate(departure)} — ${formatDate(returning)} <span>·</span> ${nights} ${nights === 1 ? "night" : "nights"} <span>·</span> ${travelers} ${travelers === 1 ? "traveller" : "travellers"}</p></div>
    <div class="booking-actions"><a href="${escapeHtml(links.flight)}" target="_blank" rel="noopener noreferrer">Search flights <span>↗</span></a><a href="${escapeHtml(links.hotel)}" target="_blank" rel="noopener noreferrer">Search hotels <span>↗</span></a></div>
    <p class="provider-note">Searches open in Google Travel. Compare details and complete reservations with the provider.</p>
    <div class="estimate-heading"><div><span class="report-kicker">ROUGH ON-TRIP ALLOWANCE</span><strong class="total-amount">${formatMoney(estimate)}</strong></div><span class="budget-badge">Budget ${formatMoney(budget)}</span></div>
    <div class="cost-list"><div><span>Accommodation <small>${nights} ${nights === 1 ? "night" : "nights"}, ${rooms} ${rooms === 1 ? "room" : "rooms"}</small></span><strong>${formatMoney(stay)}</strong></div><div><span>Food <small>${travelers} travellers</small></span><strong>${formatMoney(food)}</strong></div><div><span>Activities</span><strong>${formatMoney(activities)}</strong></div><div><span>Local transport</span><strong>${formatMoney(local)}</strong></div></div>
    <p class="estimate-exclusion">Flights, insurance, visas, taxes and personal spending are not included.</p>
    <div class="balance ${remaining < 0 ? "over-budget" : "under-budget"}"><span>${remaining < 0 ? "Over allowance by" : "Allowance remaining"}</span><strong>${formatMoney(Math.abs(remaining))}</strong></div>
    <div class="report-section"><div class="section-title"><span>IDEAS FOR YOUR KIND OF TRIP</span><span>${escapeHtml(place?.region || "WORLDWIDE SEARCH")}</span></div><div class="idea-columns">${ideas}</div><a class="map-link" href="${escapeHtml(links.map)}" target="_blank" rel="noopener noreferrer">Explore places on the map ↗</a></div>
    <div class="report-section"><div class="section-title"><span>TRAVEL NOTES</span></div><ul>${advice.map(item => `<li>${item}</li>`).join("")}</ul><p class="report-footnote">Allowance uses generic ${rate.label} daily placeholders in ZAR; costs vary greatly by country and season. Verify live rates before making plans.</p></div>
    <section class="assistant-card" aria-labelledby="assistant-title"><span class="assistant-eyebrow">AI ON HOLD FOR THIS LAUNCH</span><h3 id="assistant-title">Travel AI is coming later.</h3><p>We’re starting with destination ideas, planning tools and the Travel Kit. AI support can follow once we’ve learned from travellers.</p><form id="assistantForm"><label for="assistantQuestion">Question for a future release</label><textarea id="assistantQuestion" maxlength="900" rows="3" disabled placeholder="The AI assistant is paused."></textarea><button type="submit" id="assistantSubmit" disabled>AI assistant is on hold</button></form><p class="assistant-privacy">No trip details or questions are sent to an AI service in this release.</p><div id="assistantAnswer" class="assistant-answer" aria-live="polite" hidden></div></section>
    <button type="button" class="save-trip-button" id="saveTripOffline">Save trip to offline card ↓</button>`;
  if (TRAVEL_AI_ON_HOLD) {
    document.querySelector(".assistant-eyebrow").textContent = "AI ON HOLD FOR THIS LAUNCH";
    document.getElementById("assistant-title").textContent = "Travel AI is coming later.";
    document.querySelector(".assistant-card > p:not(.assistant-privacy)").textContent = "We’re starting with destination ideas, planning tools and the Travel Kit. AI support can follow once we’ve learned from travellers.";
    document.getElementById("assistantQuestion").disabled = true;
    const assistantSubmit = document.getElementById("assistantSubmit");
    assistantSubmit.disabled = true;
    assistantSubmit.textContent = "AI assistant is on hold";
    document.querySelector(".assistant-privacy").textContent = "The AI feature is paused while we grow the traveller community. This trip is not being sent to an AI service.";
    const assistantAnswer = document.getElementById("assistantAnswer");
    assistantAnswer.hidden = false;
    assistantAnswer.textContent = "For now, use the destination ideas, map search and Travel Kit to plan your trip.";
  }

  document.getElementById("assistantForm").addEventListener("submit", async assistantEvent => {
    assistantEvent.preventDefault();
    if (TRAVEL_AI_ON_HOLD) return;
    const question = document.getElementById("assistantQuestion").value.trim();
    const assistantAnswer = document.getElementById("assistantAnswer");
    const assistantSubmit = document.getElementById("assistantSubmit");
    assistantAnswer.hidden = false;
    assistantAnswer.textContent = "Checking your question…";
    assistantSubmit.disabled = true;
    assistantSubmit.textContent = "Looking into it…";
    try {
      const response = await fetch("/api/travel-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          trip: {
            destination,
            dates: `${formatDate(departure)} to ${formatDate(returning)}`,
            travelers,
            interests: selected.map(interest => interestLabels[interest] || interest)
          }
        })
      });
      let result;
      try { result = await response.json(); }
      catch { throw new Error("The AI service is not available on this hosting setup yet."); }
      if (!response.ok) throw new Error(result.error || "The assistant is unavailable right now.");
      const citationLinks = (result.citations || []).filter(citation => typeof citation.url === "string" && citation.url.startsWith("https://"));
      assistantAnswer.innerHTML = `<p class="assistant-answer-text">${escapeHtml(result.answer || "No answer was returned.")}</p>${citationLinks.length ? `<div class="assistant-sources"><strong>Sources</strong><ul>${citationLinks.map(citation => `<li><a href="${escapeHtml(citation.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(citation.title || new URL(citation.url).hostname)} ↗</a></li>`).join("")}</ul></div>` : ""}`;
    } catch (error) {
      assistantAnswer.textContent = error.message || "Could not reach the assistant. Try again when the site is online.";
    } finally {
      assistantSubmit.disabled = false;
      assistantSubmit.innerHTML = "Ask the travel assistant <span>→</span>";
    }
  });
  document.getElementById("saveTripOffline").addEventListener("click", () => {
    const card = readOfflineCard();
    card.trip = {
      destination,
      dates: `${formatDate(departure)} to ${formatDate(returning)}`,
      travelers: String(travelers),
      flightSearch: links.flight,
      hotelSearch: links.hotel
    };
    if (persistOfflineCard(card)) {
      document.getElementById("offlineStatus").textContent = `Saved ${destination} trip details on this device. Download a copy for offline access.`;
      document.getElementById("travel-kit").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  document.getElementById("trip-results").scrollIntoView({ behavior: "smooth", block: "start" });
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
