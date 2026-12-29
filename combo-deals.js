const MIN_MARGIN = 0.25;
const MAX_DISCOUNT = 10;
const MAX_COMBOS = 36;

const grid = document.querySelector("#comboGrid");
const search = document.querySelector("#comboSearch");
const typeFilter = document.querySelector("#comboType");
const total = document.querySelector("#comboTotal");
const empty = document.querySelector("#comboEmpty");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function money(value) {
  return `$${Number(value).toFixed(2)}`;
}

function clean(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

function typeGroup(value) {
  const type = clean(value).toLowerCase();
  if (type.includes("wine")) return "Wine";
  if (type.includes("beer") || type.includes("ale") || type.includes("lager")) return "Beer";
  if (type.includes("bourbon") || type.includes("whiskey") || type.includes("whisky") || type.includes("scotch")) return "Whiskey";
  if (type.includes("tequila") || type.includes("mezcal")) return "Tequila";
  if (type.includes("vodka")) return "Vodka";
  if (type.includes("rum")) return "Rum";
  if (type.includes("gin")) return "Gin";
  if (type.includes("brandy") || type.includes("cognac")) return "Brandy & Cognac";
  if (type.includes("liqueur") || type.includes("cordial") || type.includes("schnapps")) return "Liqueur";
  return "Spirits";
}

function inventoryItem(entry) {
  const cost = Number.parseFloat(entry.price);
  const sell = Number.parseFloat(entry.sellPrice);
  const name = clean(entry.liqName);
  const size = clean(entry.liqSize);
  if (!name || !size || !Number.isFinite(cost) || !Number.isFinite(sell) || cost <= 0 || sell <= cost) return null;
  return {
    name,
    size,
    type: clean(entry.liqType) || "Spirits",
    group: typeGroup(entry.liqType),
    cost,
    sell
  };
}

function bundlePrice(first, second) {
  const regularPrice = first.sell + second.sell;
  const cost = first.cost + second.cost;
  const maximumDiscount = Math.min(
    MAX_DISCOUNT,
    Math.floor((1 - cost / (regularPrice * (1 - MIN_MARGIN))) * 100)
  );
  if (maximumDiscount < 3) return null;

  const discount = Math.max(3, maximumDiscount);
  let price = Math.round(regularPrice * (1 - discount / 100) * 100) / 100;
  while ((price - cost) / price < MIN_MARGIN) price = Math.round((price + 0.01) * 100) / 100;

  return {
    regularPrice,
    price,
    savings: regularPrice - price,
    margin: (price - cost) / price,
    discount: Math.round((1 - price / regularPrice) * 100)
  };
}

function createCombos(entries) {
  const items = entries.map(inventoryItem).filter(Boolean);
  const groups = new Map();
  items.forEach(item => {
    const key = `${item.group}\u0000${item.name.toLowerCase()}\u0000${item.size.toLowerCase()}`;
    if (!groups.has(item.group)) groups.set(item.group, new Map());
    if (!groups.get(item.group).has(key)) groups.get(item.group).set(key, item);
  });

  const candidates = [];
  for (const [group, itemMap] of groups) {
    const groupItems = [...itemMap.values()].sort((a, b) => a.sell - b.sell);
    for (let index = 0; index < groupItems.length; index += 1) {
      for (let offset = 1; offset <= 5 && index + offset < groupItems.length; offset += 1) {
        const first = groupItems[index];
        const second = groupItems[index + offset];
        if (first.name.toLowerCase() === second.name.toLowerCase()) continue;
        const pricing = bundlePrice(first, second);
        if (!pricing) continue;
        candidates.push({ first, second, group, pricing });
      }
    }
  }

  const selected = [];
  const groupCounts = new Map();
  candidates
    .sort((a, b) => b.pricing.savings - a.pricing.savings || b.pricing.discount - a.pricing.discount)
    .forEach(candidate => {
      if (selected.length >= MAX_COMBOS) return;
      const count = groupCounts.get(candidate.group) || 0;
      if (count >= 6) return;
      const key = [candidate.first.name, candidate.first.size, candidate.second.name, candidate.second.size]
        .join("\u0000").toLowerCase();
      if (selected.some(item => item.key === key)) return;
      selected.push({ ...candidate, key });
      groupCounts.set(candidate.group, count + 1);
    });

  return selected;
}

function render(combos) {
  const query = search.value.trim().toLowerCase();
  const selectedType = typeFilter.value;
  const visible = combos.filter(combo => {
    const matchesType = selectedType === "all" || combo.group === selectedType;
    const text = `${combo.group} ${combo.first.name} ${combo.first.type} ${combo.second.name} ${combo.second.type}`.toLowerCase();
    return matchesType && (!query || text.includes(query));
  });

  total.textContent = `${visible.length} ${visible.length === 1 ? "bundle" : "bundles"}`;
  empty.hidden = visible.length > 0;
  grid.innerHTML = visible.map((combo, index) => `
    <article class="combo-card">
      <div class="combo-card-top">
        <span class="combo-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="combo-category">${escapeHtml(combo.group)} duo</span>
        <span class="combo-discount">${combo.pricing.discount}% off</span>
      </div>
      <div class="combo-bottles">
        <div class="combo-bottle combo-bottle--first"><span aria-hidden="true"></span></div>
        <span class="combo-plus" aria-hidden="true">+</span>
        <div class="combo-bottle combo-bottle--second"><span aria-hidden="true"></span></div>
      </div>
      <div class="combo-info">
        <h3>${escapeHtml(combo.first.name)}</h3>
        <p>${escapeHtml(combo.first.type)} · ${escapeHtml(combo.first.size)}</p>
        <h3>${escapeHtml(combo.second.name)}</h3>
        <p>${escapeHtml(combo.second.type)} · ${escapeHtml(combo.second.size)}</p>
        <div class="combo-price-row">
          <strong>${money(combo.pricing.price)}</strong>
          <span class="combo-regular">Reg. ${money(combo.pricing.regularPrice)}</span>
        </div>
        <div class="combo-meta">
          <span>Save ${money(combo.pricing.savings)}</span>
          <span>${Math.round(combo.pricing.margin * 100)}% margin</span>
        </div>
      </div>
    </article>
  `).join("");
}

async function init() {
  try {
    const response = await fetch("deals.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`Could not load deals.json (${response.status})`);
    const combos = createCombos(await response.json());
    const types = [...new Set(combos.map(combo => combo.group))].sort();
    typeFilter.insertAdjacentHTML("beforeend", types.map(type => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join(""));
    search.addEventListener("input", () => render(combos));
    typeFilter.addEventListener("change", () => render(combos));
    render(combos);
  } catch (error) {
    console.error(error);
    total.textContent = "Unavailable";
    empty.hidden = false;
    empty.textContent = "Deals could not be loaded. Please try again.";
  }
}

init();
