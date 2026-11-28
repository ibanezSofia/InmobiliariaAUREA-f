import { observeReveal } from "./reveal.js";

const isInternalPage = window.location.pathname.includes("/pages/");
const currentPage = window.location.pathname.split("/").pop().replace(/\.html$/i, "") || "index";

function routeUrl(route) {
  if (route === "home") return isInternalPage ? "../index.html" : "index.html";
  return isInternalPage ? `${route}.html` : `pages/${route}.html`;
}

function wireRoutes(root) {
  root.querySelectorAll("[data-route]").forEach((link) => {
    link.href = routeUrl(link.dataset.route);
    if (link.dataset.route === currentPage && link.classList.contains("nav-link")) {
      link.classList.add("is-current");
      link.setAttribute("aria-current", "page");
    }
  });
}

function initializeNavigation(header) {
  const navigation = header.querySelector(".primary-navigation");
  const menuToggle = header.querySelector(".menu-toggle");
  const label = menuToggle.querySelector(".sr-only");
  const mobile = window.matchMedia("(max-width: 900px)");

  function setOpen(open, { restoreFocus = false } = {}) {
    navigation.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Cerrar menú" : "Abrir menú";
    document.body.classList.toggle("navigation-open", open && mobile.matches);
    if (!open && restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener("click", () => setOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
  header.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
  document.addEventListener("pointerdown", (event) => { if (!header.contains(event.target)) setOpen(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setOpen(false, { restoreFocus: true });
  });
  mobile.addEventListener("change", () => setOpen(false));

  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 60);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

async function loadComponent(hostId, file) {
  const host = document.getElementById(hostId);
  if (!host) return null;
  const response = await fetch(new URL(`../../components/${file}`, import.meta.url));
  if (!response.ok) throw new Error(`No se pudo cargar ${file} (${response.status}).`);
  host.innerHTML = await response.text();
  wireRoutes(host);
  return host;
}

loadComponent("navbar-container", "navbar.html")
  .then((host) => host && initializeNavigation(host.querySelector(".site-header")))
  .catch((error) => console.error("Error al iniciar la navegación de AUREA Properties.", error));

loadComponent("footer-container", "footer.html")
  .catch((error) => console.error("Error al cargar el pie de página.", error));

observeReveal();
