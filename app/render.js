// DealHound — renders deal cards and the compare table from data.js.
// One job: turn the deal list into DOM. Filtering/sorting state lives here.
import { DEALS, COMPARE, discountOf, savedOf, money } from "./data.js";

const VERDICT_CLASS = {
  "NEW LOW": "v-new",
  STRONG: "v-strong",
  GOOD: "v-good",
  ROUTINE: "v-routine",
};

export function dealCard(d) {
  const pct = discountOf(d);
  const el = document.createElement("article");
  el.className = "card";
  el.dataset.cat = d.cat;
  el.dataset.store = d.store;
  el.dataset.pct = String(pct);
  el.innerHTML =
    '<div class="card-top"><span class="store">' + escapeHtml(d.store) + "</span>" +
    '<span class="verdict ' + VERDICT_CLASS[d.verdict] + '">' + d.verdict + "</span></div>" +
    '<h3 class="card-name">' + escapeHtml(d.name) + "</h3>" +
    '<div class="price-row"><span class="sale">' + money(d.sale) + '</span><span class="was">' + money(d.was) + "</span>" +
    '<span class="pct">-' + pct + "%</span></div>" +
    '<p class="save">You save ' + money(savedOf(d)) + "</p>" +
    '<p class="evidence">' + escapeHtml(d.evidence) + "</p>" +
    '<p class="meta">Checked ' + escapeHtml(d.checked || "27 Nov 2026, 18:30 WIB") + " · " + escapeHtml(d.source) + "</p>" +
    '<a class="cta" href="' + escapeAttr(d.link) + '" target="_blank" rel="noopener">View at ' + escapeHtml(d.store) + " ↗</a>";
  return el;
}

export function renderDeals(list, host) {
  host.textContent = "";
  if (list.length === 0) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No deals match those filters. Loosen the discount or clear the search.";
    host.appendChild(p);
    return;
  }
  for (const d of list) host.appendChild(dealCard(d));
}

export function renderCompare(host) {
  host.textContent = "";
  for (const c of COMPARE) {
    const winA = c.a.price <= c.b.price;
    const row = document.createElement("div");
    row.className = "cmp-row";
    row.innerHTML =
      '<div class="cmp-name">' + escapeHtml(c.name) + "</div>" +
      '<div class="cmp-cell' + (winA ? " win" : "") + '"><span class="cmp-store">' + escapeHtml(c.a.store) + "</span>" +
      '<span class="cmp-price">' + money(c.a.price) + "</span>" + (winA ? '<span class="cmp-tag">cheapest</span>' : "") + "</div>" +
      '<div class="cmp-cell' + (!winA ? " win" : "") + '"><span class="cmp-store">' + escapeHtml(c.b.store) + "</span>" +
      '<span class="cmp-price">' + money(c.b.price) + "</span>" + (!winA ? '<span class="cmp-tag">cheapest</span>' : "") + "</div>" +
      '<p class="cmp-note">' + escapeHtml(c.note) + "</p>";
    host.appendChild(row);
  }
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
export function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

// Filters: { q, cat, store, minPct, sort } -> filtered + sorted copy of DEALS.
export function applyFilters(f) {
  const q = (f.q || "").trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    if (f.cat && f.cat !== "All" && d.cat !== f.cat) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.minPct && discountOf(d) < f.minPct) return false;
    return true;
  });
  const by = f.sort || "discount";
  if (by === "discount") list = list.slice().sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  else if (by === "saved") list = list.slice().sort((a, b) => savedOf(b) - savedOf(a));
  else if (by === "price") list = list.slice().sort((a, b) => a.sale - b.sale);
  else if (by === "newlow") list = list.slice().sort((a, b) => (a.verdict === "NEW LOW" ? 0 : 1) - (b.verdict === "NEW LOW" ? 0 : 1) || discountOf(b) - discountOf(a));
  return list;
}
