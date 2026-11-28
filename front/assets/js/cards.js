import { observeReveal } from "./reveal.js";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const contactUrl = () => (window.location.pathname.includes("/pages/") ? "contacto.html" : "pages/contacto.html");

export function formatPrice(property) {
  return `USD ${property.price.toLocaleString("es-AR")}${property.operation === "alquiler" ? " / mes" : ""}`;
}

export function cardTemplate(property, { favorite = null, delay = 0 } = {}) {
  const favButton = favorite === null ? "" : `
    <button class="fav-button" type="button" data-fav="${property.code}" aria-pressed="${favorite}"
      aria-label="${favorite ? "Quitar de favoritos" : "Guardar en favoritos"}: ${escapeHtml(property.title)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
    </button>`;

  return `
    <article class="property-card" data-reveal style="--d:${delay}ms">
      <a class="property-image-link" href="${contactUrl()}" aria-label="Consultar por ${escapeHtml(property.title)}">
        <img src="${property.image}" alt="${escapeHtml(property.title)}, ${escapeHtml(property.location)}" loading="lazy">
        <span class="property-tag">${property.operation === "venta" ? "En venta" : "En alquiler"}</span>
      </a>${favButton}
      <div class="property-info">
        <p class="property-location">${escapeHtml(property.location)}</p>
        <h3>${escapeHtml(property.title)}</h3>
        <div class="property-meta"><span>${property.bedrooms} dorm.</span><span>${property.area.toLocaleString("es-AR")} m²</span><span>${escapeHtml(property.feature)}</span></div>
        <p class="property-price">${formatPrice(property)}</p>
      </div>
    </article>`;
}

export function renderCards(container, list, options = {}) {
  container.innerHTML = list.map((p, i) => cardTemplate(p, {
    favorite: options.isFavorite ? options.isFavorite(p.code) : null,
    delay: (i % 3) * 80,
  })).join("");
  observeReveal(container);
}
