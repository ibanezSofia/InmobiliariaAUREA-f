const photo = (id, w = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export { photo };

export const properties = [
  { code: "AUR-001", title: "Casa del Ombú", operation: "venta", type: "casa", location: "San Isidro, Buenos Aires", price: 890000, bedrooms: 4, area: 320, feature: "Jardín", image: photo("photo-1600607687920-4e2a09cf159d"), publishedAt: "2025-02-14" },
  { code: "AUR-002", title: "Figueroa Residences", operation: "venta", type: "departamento", location: "Palermo, CABA", price: 520000, bedrooms: 3, area: 186, feature: "Terraza", image: photo("photo-1600210492486-724fe5c67fb0"), publishedAt: "2025-02-02" },
  { code: "AUR-003", title: "Alvear Residences", operation: "venta", type: "departamento", location: "Recoleta, CABA", price: 645000, bedrooms: 3, area: 210, feature: "Balcón corrido", image: photo("photo-1600585154340-be6161a56a0c"), publishedAt: "2025-01-28" },
  { code: "AUR-004", title: "Finca La Cumbre", operation: "venta", type: "campo", location: "Valle de Uco, Mendoza", price: 1200000, bedrooms: 5, area: 1800, feature: "Viñedo", image: photo("photo-1510798831971-661eb04b3739"), publishedAt: "2025-01-18" },
  { code: "AUR-005", title: "Residencia frente al río", operation: "venta", type: "casa", location: "Nordelta, Tigre", price: 720000, bedrooms: 5, area: 420, feature: "Muelle", image: photo("photo-1600047509807-ba8f99d2cdde"), publishedAt: "2024-12-20" },
  { code: "AUR-006", title: "Departamento en Belgrano", operation: "venta", type: "departamento", location: "Belgrano, CABA", price: 195000, bedrooms: 1, area: 68, feature: "Luminoso", image: photo("photo-1600607687939-ce8a6c25118c"), publishedAt: "2024-12-02" },
  { code: "AUR-007", title: "Refugio de Mar", operation: "alquiler", type: "casa", location: "Punta del Este, Uruguay", price: 8500, bedrooms: 5, area: 410, feature: "Piscina", image: photo("photo-1600566753086-00f18fb6b3ea"), publishedAt: "2025-02-10" },
  { code: "AUR-008", title: "Loft de Colegiales", operation: "alquiler", type: "departamento", location: "Colegiales, CABA", price: 1900, bedrooms: 1, area: 74, feature: "Doble altura", image: photo("photo-1600566752355-35792bedcfea"), publishedAt: "2025-02-05" },
  { code: "AUR-009", title: "Casa Pilar Club", operation: "alquiler", type: "casa", location: "Pilar, Buenos Aires", price: 4200, bedrooms: 4, area: 300, feature: "Cancha de tenis", image: photo("photo-1613490493576-7fde63acd811"), publishedAt: "2025-01-22" },
  { code: "AUR-010", title: "Torre del Parque", operation: "alquiler", type: "departamento", location: "Puerto Madero, CABA", price: 3600, bedrooms: 2, area: 125, feature: "Vista al río", image: photo("photo-1600573472592-401b489a3cdc"), publishedAt: "2025-01-09" },
];

export const normalize = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-AR").trim();
