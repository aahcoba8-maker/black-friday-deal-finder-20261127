// DealHound — boot: wires search, filters, sort and the compare section.
// One job: connect the controls in index.html to render.js.
import { DEALS, COMPARE, CATEGORIES, STORES, CHECKED_AT, discountOf, savedOf, money } from "./data.js";
import { renderDeals, renderCompare, applyFilters } from "./render.js";

const $ = (id) => document.getElementById(id);

function readParams() {
  const p = new URLSearchParams(location.search);
  return {
    q: p.get("q") || "",
    cat: p.get("cat") || "All",
    store: p.get("store") || "All",
    minPct: Number(p.get("min") || 0),
    sort: p.get("sort") || "discount",
    view: p.get("view") || "",
  };
}

function fillSelect(sel, items) {
  for (const it of items) {
    const o = document.createElement("option");
    o.value = it;
    o.textContent = it;
    sel.appendChild(o);
  }
}

function stats() {
  const total = DEALS.reduce((s, d) => s + savedOf(d), 0);
  const maxPct = Math.max(...DEALS.map(discountOf));
  const newLows = DEALS.filter((d) => d.verdict === "NEW LOW").length;
  $("stat-deals").textContent = String(DEALS.length);
  $("stat-stores").textContent = String(STORES.length);
  $("stat-max").textContent = "−" + maxPct + "%";
  $("stat-saved").textContent = money(total);
  $("stat-lows").textContent = String(newLows);
  $("checked-line").textContent = "All " + DEALS.length + " prices checked " + CHECKED_AT + " · " + COMPARE.length + " products compared across stores";
}

function currentFilters() {
  return {
    q: $("q").value,
    cat: $("cat").value,
    store: $("store").value,
    minPct: Number($("minpct").value),
    sort: $("sort").value,
  };
}

function refresh() {
  const f = currentFilters();
  const list = applyFilters(f);
  renderDeals(list, $("grid"));
  $("count").textContent = list.length + " of " + DEALS.length + " deals";
  const active = [];
  if (f.q) active.push('"' + f.q + '"');
  if (f.cat !== "All") active.push(f.cat);
  if (f.store !== "All") active.push(f.store);
  if (f.minPct) active.push("≥" + f.minPct + "% off");
  $("active-filters").textContent = active.length ? "Showing: " + active.join(" · ") : "Showing all deals, sorted by biggest discount";
}

function init() {
  const p = readParams();
  fillSelect($("cat"), ["All", ...CATEGORIES]);
  fillSelect($("store"), ["All", ...STORES]);
  $("q").value = p.q;
  $("cat").value = CATEGORIES.includes(p.cat) ? p.cat : "All";
  $("store").value = STORES.includes(p.store) ? p.store : "All";
  $("minpct").value = String([0, 20, 30, 40, 50].includes(p.minPct) ? p.minPct : 0);
  $("sort").value = ["discount", "saved", "price", "newlow"].includes(p.sort) ? p.sort : "discount";
  for (const id of ["q", "cat", "store", "minpct", "sort"]) {
    $(id).addEventListener("input", refresh);
    $(id).addEventListener("change", refresh);
  }
  $("clear").addEventListener("click", () => {
    $("q").value = "";
    $("cat").value = "All";
    $("store").value = "All";
    $("minpct").value = "0";
    $("sort").value = "discount";
    refresh();
  });
  stats();
  renderCompare($("compare-rows"));
  refresh();
  if (p.view === "compare") $("compare").scrollIntoView();
}

document.addEventListener("DOMContentLoaded", init);
