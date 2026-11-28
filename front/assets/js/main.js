import { properties, normalize } from "./data.js";
import { renderCards } from "./cards.js";

const form = document.querySelector("#property-search");
const grid = document.querySelector("#property-grid");
const title = document.querySelector("#results-title");
const eyebrow = document.querySelector("#results-eyebrow");
const feedback = document.querySelector("#search-feedback");
const clearButton = document.querySelector("#clear-search");
const viewAll = document.querySelector("#view-all");
const featured = properties.slice(0, 3);

function showFeatured() {
  grid.classList.add("is-featured");
  eyebrow.textContent = "Selección AUREA";
  title.innerHTML = "Propiedades <em>destacadas</em>";
  feedback.textContent = "";
  clearButton.hidden = true;
  viewAll.hidden = false;
  renderCards(grid, featured);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const operation = data.get("operation");
  const type = data.get("type");
  const location = normalize(String(data.get("location") || ""));

  const results = properties.filter((p) =>
    (!operation || p.operation === operation) &&
    (!type || p.type === type) &&
    (!location || normalize(p.location).includes(location)));

  grid.classList.remove("is-featured");
  eyebrow.textContent = "Resultados de tu búsqueda";
  title.innerHTML = `Encontramos <em>${results.length}</em>`;
  clearButton.hidden = false;
  viewAll.hidden = true;
  feedback.textContent = results.length ? "" : "No encontramos propiedades con esos criterios. Probá con otra búsqueda.";
  renderCards(grid, results);
  document.querySelector("#propiedades").scrollIntoView({ behavior: "smooth" });
});

clearButton.addEventListener("click", () => { form.reset(); showFeatured(); });
showFeatured();
