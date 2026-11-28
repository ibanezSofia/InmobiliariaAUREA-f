import { properties, normalize } from "./data.js";
import { renderCards } from "./cards.js";

const operation = document.body.dataset.operation;
const FAVORITES_KEY = "aurea-favoritos";
const $ = (id) => document.getElementById(id);
const grid = $("property-grid");
const empty = $("empty-state");
const count = $("results-count");
const clearLink = $("clear-filters");
const favToggle = $("fav-toggle");
const favCount = $("fav-count");
const filters = { location: $("f-location"), type: $("f-type"), price: $("f-price"), bedrooms: $("f-bedrooms") };
const sortSelect = $("sort");

const sorters = {
  recent: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  area: (a, b) => b.area - a.area,
};

let onlyFavorites = false;
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"); } catch { favorites = []; }
if (!Array.isArray(favorites)) favorites = [];

function saveFavorites() {
  try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); } catch { /* sin almacenamiento disponible */ }
}

function hasActiveFilters() {
  return onlyFavorites || Object.values(filters).some((el) => el.value.trim());
}

function render() {
  const location = normalize(filters.location.value);
  const maxPrice = Number(filters.price.value) || Infinity;
  const minBedrooms = Number(filters.bedrooms.value) || 0;

  const list = properties
    .filter((p) =>
      p.operation === operation &&
      (!filters.type.value || p.type === filters.type.value) &&
      p.price <= maxPrice &&
      p.bedrooms >= minBedrooms &&
      (!location || normalize(p.location).includes(location)) &&
      (!onlyFavorites || favorites.includes(p.code)))
    .sort(sorters[sortSelect.value]);

  count.innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? "propiedad" : "propiedades"}`;
  clearLink.hidden = !hasActiveFilters();
  favCount.textContent = favorites.length;
  favToggle.setAttribute("aria-pressed", String(onlyFavorites));
  empty.hidden = list.length > 0;
  grid.hidden = list.length === 0;
  renderCards(grid, list, { isFavorite: (code) => favorites.includes(code) });
}

function clearFilters() {
  Object.values(filters).forEach((el) => { el.value = ""; });
  onlyFavorites = false;
  render();
}

Object.values(filters).forEach((el) => el.addEventListener("input", render));
sortSelect.addEventListener("change", render);
clearLink.addEventListener("click", clearFilters);
$("empty-clear").addEventListener("click", clearFilters);
favToggle.addEventListener("click", () => { onlyFavorites = !onlyFavorites; render(); });
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-fav]");
  if (!button) return;
  const code = button.dataset.fav;
  favorites = favorites.includes(code) ? favorites.filter((c) => c !== code) : [...favorites, code];
  saveFavorites();
  render();
});

render();
