const deals = [
  { id: 1, name: "818 Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$34.99", oldPrice: "$39.99", save: "Save $5", image: "818-blanco.webp" },
  { id: 2, name: "818 Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$39.99", oldPrice: "$44.99", save: "Save $5", image: "818-reposado.webp" },
  { id: 3, name: "Tito's Handmade Vodka", type: "Vodka · 750 ml", category: "spirits", price: "$21.99", oldPrice: "$26.99", save: "Save $5", image: "Titos.webp" },
  { id: 4, name: "Baileys Original", type: "Irish cream · 750 ml", category: "spirits", price: "$24.99", oldPrice: "$28.99", save: "Save $4", image: "baileys.webp" },
  { id: 5, name: "Basil Hayden", type: "Kentucky bourbon · 750 ml", category: "whiskey", price: "$34.99", oldPrice: "$39.99", save: "Save $5", image: "basil-hayden.webp" },
  { id: 6, name: "Johnnie Walker Black", type: "Blended Scotch whisky", category: "whiskey", price: "$36.99", oldPrice: "$42.99", save: "Save $6", image: "blackLabel.webp" },
  { id: 7, name: "Blanton's Bourbon", type: "Single barrel bourbon · 750 ml", category: "whiskey", price: "$69.99", oldPrice: "$79.99", save: "Save $10", image: "blantons.webp" },
  { id: 8, name: "Johnnie Walker Blue", type: "Blended Scotch · 50 ml", category: "whiskey", price: "$19.99", oldPrice: "$24.99", save: "Save $5", image: "blueLabel-50ml.webp" },
  { id: 9, name: "Buffalo Trace", type: "Kentucky bourbon · 750 ml", category: "whiskey", price: "$26.99", oldPrice: "$31.99", save: "Save $5", image: "buffalo-trace.webp" },
  { id: 10, name: "Bulleit Bourbon", type: "Kentucky straight bourbon", category: "whiskey", price: "$27.99", oldPrice: "$32.99", save: "Save $5", image: "bulleitBourbon.webp" },
  { id: 11, name: "BuzzBallz", type: "Chilled cocktail · 200 ml", category: "spirits", price: "$3.99", oldPrice: "$4.99", save: "Save $1", image: "buzzballz.webp" },
  { id: 12, name: "Casamigos Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$44.99", oldPrice: "$49.99", save: "Save $5", image: "casamigo-reposado.webp" },
  { id: 13, name: "Casamigos Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$39.99", oldPrice: "$44.99", save: "Save $5", image: "casamigoBlanco.webp" },
  { id: 14, name: "Cazadores Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$22.99", oldPrice: "$26.99", save: "Save $4", image: "cazadores-blanco.webp" },
  { id: 15, name: "Cazadores Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$24.99", oldPrice: "$28.99", save: "Save $4", image: "cazadores-reposado.webp" },
  { id: 16, name: "Centenario Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$29.99", oldPrice: "$34.99", save: "Save $5", image: "centenario-reposado.webp" },
  { id: 17, name: "Clase Azul Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$149.99", oldPrice: "$169.99", save: "Save $20", image: "claseAzul-reposaod.webp" },
  { id: 18, name: "Corralejo Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$27.99", oldPrice: "$32.99", save: "Save $5", image: "corralejo-reposado.webp" },
  { id: 19, name: "Crown Royal Apple", type: "Flavored whisky · 750 ml", category: "whiskey", price: "$29.99", oldPrice: "$34.99", save: "Save $5", image: "crownRoyal-apple.webp" },
  { id: 20, name: "Crown Royal Blackberry", type: "Flavored whisky · 750 ml", category: "whiskey", price: "$29.99", oldPrice: "$34.99", save: "Save $5", image: "crownRoyalBlueberry.webp" },
  { id: 21, name: "Cutwater Lime Margarita", type: "Ready-to-drink cocktail", category: "spirits", price: "$11.99", oldPrice: "$14.99", save: "Save $3", image: "cutwater-Lime-Margarita.webp" },
  { id: 22, name: "DAOU Cabernet Sauvignon", type: "Red wine · 750 ml", category: "wine", price: "$19.99", oldPrice: "$24.99", save: "Save $5", image: "daou-cabernet.webp" },
  { id: 23, name: "Don Julio Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$44.99", oldPrice: "$49.99", save: "Save $5", image: "donJulio-blanco.webp" },
  { id: 24, name: "Don Julio Reposado", type: "Tequila · 750 ml", category: "spirits", price: "$49.99", oldPrice: "$54.99", save: "Save $5", image: "donJulio-reposado.webp" },
  { id: 25, name: "Eagle Rare", type: "10-year bourbon · 750 ml", category: "whiskey", price: "$59.99", oldPrice: "$69.99", save: "Save $10", image: "eagleRare.webp" },
  { id: 26, name: "El Silencio Mezcal", type: "Mezcal · 750 ml", category: "spirits", price: "$32.99", oldPrice: "$37.99", save: "Save $5", image: "elSilencio-mezcal.webp" },
  { id: 27, name: "Espolòn Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$25.99", oldPrice: "$29.99", save: "Save $4", image: "espolon-blanco.webp" },
  { id: 28, name: "Fireball", type: "Cinnamon whisky · 50 ml", category: "whiskey", price: "$1.99", oldPrice: "$2.49", save: "Save $0.50", image: "fireball-50ml.webp" },
  { id: 29, name: "Gran Malo", type: "Spicy tamarind tequila · 750 ml", category: "spirits", price: "$27.99", oldPrice: "$32.99", save: "Save $5", image: "granMalo.webp" },
  { id: 30, name: "Jameson Irish Whiskey", type: "Irish whiskey · 750 ml", category: "whiskey", price: "$27.99", oldPrice: "$32.99", save: "Save $5", image: "jameson.webp" },
  { id: 31, name: "José Cuervo Silver", type: "Tequila · 750 ml", category: "spirits", price: "$19.99", oldPrice: "$23.99", save: "Save $4", image: "joseCuervo-silver.webp" },
  { id: 32, name: "LALO Blanco", type: "Tequila · 750 ml", category: "spirits", price: "$39.99", oldPrice: "$44.99", save: "Save $5", image: "lalo-blanco.webp" },
  { id: 33, name: "La Marca Prosecco", type: "Sparkling wine · 750 ml", category: "wine", price: "$14.99", oldPrice: "$18.99", save: "Save $4", image: "lamarca-prosecco.webp" },
  { id: 34, name: "Maker's Mark", type: "Kentucky bourbon · 750 ml", category: "whiskey", price: "$29.99", oldPrice: "$34.99", save: "Save $5", image: "makers-mark.webp" },
  { id: 35, name: "Maker's Mark", type: "Kentucky bourbon · 50 ml", category: "whiskey", price: "$3.99", oldPrice: "$4.99", save: "Save $1", image: "makersMark-50ml.webp" },
  { id: 36, name: "Patrón Silver", type: "Tequila · 750 ml", category: "spirits", price: "$44.99", oldPrice: "$49.99", save: "Save $5", image: "patron-silver.webp" },
  { id: 37, name: "Veuve Clicquot Brut", type: "Champagne · 750 ml", category: "wine", price: "$54.99", oldPrice: "$64.99", save: "Save $10", image: "veuve-clicquot-brut.webp" },
  { id: 38, name: "Woodford Reserve", type: "Kentucky bourbon · 750 ml", category: "whiskey", price: "$34.99", oldPrice: "$39.99", save: "Save $5", image: "woodford-reserve.webp" },
];

const grid = document.querySelector("#dealGrid");
const search = document.querySelector("#searchInput");
const total = document.querySelector("#dealTotal");
const empty = document.querySelector("#emptyState");
const savedCount = document.querySelector("#savedCount");
const toast = document.querySelector("#toast");
let category = "all";
let saved = new Set(JSON.parse(localStorage.getItem("savedDeals") || "[]"));

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = deals.filter((deal) => (category === "all" || deal.category === category)
    && `${deal.name} ${deal.type}`.toLowerCase().includes(query));
  total.textContent = `${visible.length} ${visible.length === 1 ? "bottle" : "bottles"}`;
  empty.hidden = visible.length > 0;
  grid.innerHTML = visible.map((deal) => `
    <article class="deal-card">
      <div class="bottle-art">
        <button class="save-button ${saved.has(deal.id) ? "saved" : ""}" data-save="${deal.id}" aria-label="${saved.has(deal.id) ? "Remove" : "Save"} ${deal.name}">${saved.has(deal.id) ? "♥" : "♡"}</button>
        <img class="product-image" src="images/${deal.image}" alt="${deal.name}" loading="lazy" />
      </div>
      <div class="deal-info">
        <h3 class="deal-name">${deal.name}</h3>
        <p class="deal-meta">${deal.type}</p>
        <div class="price-row"><span class="price">${deal.price}<span class="old-price">${deal.oldPrice}</span></span><span class="save-pill">${deal.save}</span></div>
      </div>
    </article>
  `).join("");
  savedCount.textContent = saved.size;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  category = button.dataset.category;
  document.querySelectorAll(".filter").forEach((item) => item.classList.toggle("active", item === button));
  render();
});

search.addEventListener("input", render);
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const id = Number(button.dataset.save);
  saved.has(id) ? saved.delete(id) : saved.add(id);
  localStorage.setItem("savedDeals", JSON.stringify([...saved]));
  render();
  showToast(saved.has(id) ? "Deal saved for later" : "Deal removed from saved");
});

document.querySelector("#savedButton").addEventListener("click", () => {
  if (!saved.size) {
    showToast("Tap a heart to save a deal");
    return;
  }
  category = "all";
  search.value = "";
  document.querySelectorAll(".filter").forEach((item) => item.classList.toggle("active", item.dataset.category === "all"));
  grid.querySelectorAll(".deal-card").forEach((card) => {
    card.style.display = saved.has(Number(card.querySelector("[data-save]").dataset.save)) ? "" : "none";
  });
  showToast(`${saved.size} saved ${saved.size === 1 ? "deal" : "deals"}`);
});

render();
