// Formularios con validación nativa y mensaje de confirmación.
// Aún no hay backend: al enviar solo se muestra la confirmación.
document.querySelectorAll("form[data-success-title]").forEach((form) => {
  const success = document.createElement("div");
  success.className = "form-success";
  success.hidden = true;
  success.setAttribute("role", "status");
  success.innerHTML = `
    <p class="eyebrow">Recibido</p>
    <h3></h3>
    <p></p>
    <button class="button button-ghost" type="button">Enviar otra consulta</button>`;
  success.querySelector("h3").textContent = form.dataset.successTitle;
  success.querySelector("p:not(.eyebrow)").textContent = form.dataset.successText;
  form.after(success);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.hidden = true;
    success.hidden = false;
    success.querySelector("button").focus();
  });
  success.querySelector("button").addEventListener("click", () => {
    form.reset();
    success.hidden = true;
    form.hidden = false;
  });
});
