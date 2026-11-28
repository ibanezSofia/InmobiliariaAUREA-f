// Valores de referencia en USD por m² (datos de demostración).
const pricePerSquareMeter = {
  "Palermo, CABA": 3300,
  "Recoleta, CABA": 3100,
  "Belgrano, CABA": 2900,
  "San Isidro, Buenos Aires": 2800,
  "Nordelta, Tigre": 2200,
  "Punta del Este, Uruguay": 3800,
};

const form = document.querySelector("#estimate-form");
const result = document.querySelector("#estimate-result");
const zone = form.elements.zone;

Object.keys(pricePerSquareMeter).forEach((name) => zone.add(new Option(name, name)));

const round = (value) => (Math.round(value / 1000) * 1000).toLocaleString("es-AR");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const area = Number(form.elements.area.value);
  const base = pricePerSquareMeter[zone.value] * area;
  result.innerHTML = `
    <div class="estimate">
      <small>Rango estimado</small>
      <strong>USD ${round(base * 0.92)} – ${round(base * 1.08)}</strong>
      <p>Valor de referencia calculado sobre promedios por zona. La tasación profesional considera estado, orientación, amenities y comparables recientes.</p>
    </div>`;
});
form.addEventListener("input", () => { result.innerHTML = ""; });
