import { getEventById, averageRating } from "../data.js";
import { AIRPORTS, ORIGIN_CODES } from "../airports.js";
import { cheapestFlightPrice } from "../flights.js";
import {
  starsHtml, eventImageHtml, crowdColorClasses, escapeHtml, formatUSD,
  getCompareIds, removeFromCompare, clearCompare,
} from "../utils.js";

function rowLabelCell(label) {
  return `<td class="sticky left-0 z-10 bg-neutral-950 border-b border-white/10 px-4 py-3 text-sm text-neutral-400 font-medium whitespace-nowrap">${label}</td>`;
}

export function renderCompare(root) {
  const ids = getCompareIds();
  const events = ids.map(getEventById).filter(Boolean);

  if (!events.length) {
    root.innerHTML = `
      <div class="text-center py-24">
        <div class="text-5xl mb-4">🧳</div>
        <h1 class="font-serif text-2xl mb-2">Nothing to compare yet</h1>
        <p class="text-neutral-400 max-w-md mx-auto">Add a few events from Discover (tap the "+" on any card) to compare dates, ratings, and estimated flight costs side by side.</p>
        <a href="#/" class="inline-block mt-6 px-5 py-2.5 rounded-full bg-amber-500 text-neutral-950 text-sm font-semibold hover:bg-amber-400 transition">Browse events</a>
      </div>`;
    return;
  }

  root.innerHTML = `
    <div class="flex items-center justify-between flex-wrap gap-3 mb-6">
      <div>
        <h1 class="font-serif text-3xl">Compare events</h1>
        <p class="text-neutral-400 text-sm mt-1">${events.length} event${events.length > 1 ? "s" : ""} selected</p>
      </div>
      <div class="flex items-center gap-3">
        <label class="text-sm text-neutral-400">Home airport</label>
        <select id="compare-origin" class="bg-neutral-900 border border-white/15 text-sm rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500/60">
          ${ORIGIN_CODES.map((code) => `<option value="${code}">${AIRPORTS[code].city} (${code})</option>`).join("")}
        </select>
        <button id="clear-compare-btn" class="text-sm text-neutral-400 hover:text-rose-400 transition">Clear all</button>
      </div>
    </div>

    <div class="overflow-x-auto rounded-2xl border border-white/10">
      <table class="min-w-full border-collapse" id="compare-table">
        <thead>
          <tr>
            <th class="sticky left-0 z-20 bg-neutral-950 border-b border-white/10 px-4 py-3 text-left text-sm text-neutral-500 min-w-[160px]"></th>
            ${events.map((e) => `
              <th class="border-b border-white/10 px-4 py-3 min-w-[240px] text-left align-top">
                <div class="relative">
                  ${eventImageHtml(e, { className: "h-28 w-full rounded-xl", iconSizeClass: "text-4xl" })}
                  <button data-remove="${e.id}" class="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/60 hover:bg-rose-600 border border-white/20 flex items-center justify-center text-xs" title="Remove">✕</button>
                </div>
                <a href="#/event/${e.id}" class="block font-serif text-base mt-2 hover:text-amber-300 transition">${escapeHtml(e.shortName)}</a>
                <div class="text-xs text-neutral-500">${escapeHtml(e.city)}, ${escapeHtml(e.country)}</div>
              </th>`).join("")}
          </tr>
        </thead>
        <tbody id="compare-body">
        </tbody>
      </table>
    </div>
  `;

  const originSelect = root.querySelector("#compare-origin");
  const body = root.querySelector("#compare-body");

  function renderBody() {
    const origin = originSelect.value;
    const rows = [
      { label: "Dates", cell: (e) => `<span class="text-sm">${escapeHtml(e.dateLabel)}</span>` },
      { label: "Rating", cell: (e) => {
          const r = averageRating(e);
          return `<div class="flex items-center gap-1.5">${starsHtml(r, "text-xs")}${r ? `<span class="text-xs text-neutral-400">${r} (${e.reviews.length})</span>` : ""}</div>`;
        } },
      { label: "Crowd level", cell: (e) => `<span class="text-xs px-2 py-0.5 rounded-full border ${crowdColorClasses(e.crowdLevel)}">${e.crowdLevel}</span>` },
      { label: "Typical cost", cell: (e) => `<span class="text-sm">${e.costLevel}</span>` },
      { label: "Best for", cell: (e) => e.bestFor.map((t) => `<span class="inline-block text-[11px] px-2 py-0.5 rounded-full bg-white/10 mr-1 mb-1">${escapeHtml(t)}</span>`).join("") },
      { label: `Cheapest flight from ${AIRPORTS[origin].city}`, cell: (e) => {
          const price = cheapestFlightPrice(origin, e.nearestAirport, e.dateLabel);
          return price != null
            ? `<span class="text-sm font-semibold">${formatUSD(price)}</span> <span class="text-[11px] text-neutral-500">round trip, est.</span>`
            : `<span class="text-xs text-neutral-500">-</span>`;
        } },
      { label: "Top review", cell: (e) => {
          const top = [...e.reviews].sort((a, b) => b.rating - a.rating)[0];
          return top ? `<p class="text-xs text-neutral-400 italic leading-snug">"${escapeHtml(top.comment)}"</p><p class="text-[11px] text-neutral-600 mt-1">- ${escapeHtml(top.author)} <span class="uppercase tracking-wide">(sample)</span></p>` : "";
        } },
    ];

    body.innerHTML = rows.map((row) => `
      <tr>
        ${rowLabelCell(row.label)}
        ${events.map((e) => `<td class="border-b border-white/10 px-4 py-3 align-top">${row.cell(e)}</td>`).join("")}
      </tr>
    `).join("");
  }

  renderBody();
  originSelect.addEventListener("change", renderBody);

  root.querySelector("#clear-compare-btn").addEventListener("click", () => {
    clearCompare();
    window.dispatchEvent(new CustomEvent("compare-changed"));
    renderCompare(root);
  });

  root.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCompare(btn.getAttribute("data-remove"));
      window.dispatchEvent(new CustomEvent("compare-changed"));
      renderCompare(root);
    });
  });
}
