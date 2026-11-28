const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 })
  : null;

/** Activa la animación de entrada en los elementos [data-reveal] dentro de `root`. */
export function observeReveal(root = document) {
  root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
    if (observer) observer.observe(el);
    else el.classList.add("is-visible");
  });
}

observeReveal();
