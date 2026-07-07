import { EVENTS, averageRating } from "../data.js";
import {
  starsHtml, eventImageHtml, crowdColorClasses,
  escapeHtml, isComparing, toggleCompare,
} from "../utils.js";

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const state = {
  query: "",
  continent: "All",
  category: "All",
  month: "All",
  sort: "date",
};

function uniqueSorted(values) {
  return [...new Set(values)].sort();
}

function matchesFilters(event) {
  const q = state.query.trim().toLowerCase();
  if (q) {
    const haystack = `${event.name} ${event.shortName} ${event.city} ${event.country} ${event.category}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  if (state.continent !== "All" && event.continent !== state.continent) return false;
  if (state.category !== "All" && event.category !== state.category) return false;
  if (state.month !== "All" && !event.months.includes(Number(state.month))) return false;
  return true;
}

function sortEvents(list) {
  const arr = [...list];
  if (state.sort === "rating") {
    arr.sort((a, b) => (averageRating(b) || 0) - (averageRating(a) || 0));
  } else if (state.sort === "name") {
    arr.sort((a, b) => a.shortName.localeCompare(b.shortName));
  } else if (state.sort === "month") {
    arr.sort((a, b) => Math.min(...a.months) - Math.min(...b.months));
  }
  return arr;
}

function eventCardHtml(event) {
  const rating = averageRating(event);
  const comparing = isComparing(event.id);
  return `
  <div class="group relative rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden card-hover fade-in" data-card="${event.id}">
    <a href="#/event/${event.id}" class="block">
      ${eventImageHtml(event, { className: "h-44 w-full" })}
      <div class="absolute top-2 left-2 flex flex-wrap gap-1.5 max-w-[85%]">
        <span class="chip text-[11px] font-medium px-2 py-1 rounded-full bg-black/50 backdrop-blur text-white border border-white/10">${event.categoryIcon} ${escapeHtml(event.category)}</span>
      </div>
    </a>
    <button data-compare-toggle="${event.id}"
      class="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center border transition
      ${comparing ? "bg-amber-500 border-amber-400 text-neutral-950" : "bg-black/50 border-white/20 text-white hover:bg-black/70"}"
      title="${comparing ? "Remove from compare" : "Add to compare"}">
      ${comparing ? "✓" : "+"}
    </button>

    <a href="#/event/${event.id}" class="block p-4">
      <div class="flex items-start justify-between gap-2">
        <h3 class="font-serif text-lg leading-snug">${escapeHtml(event.shortName)}</h3>
      </div>
      <p class="text-sm text-neutral-400 mt-0.5">${escapeHtml(event.city)}, ${escapeHtml(event.country)}</p>
      <p class="text-sm text-neutral-300 mt-2">${escapeHtml(event.dateLabel)}</p>

      <div class="flex items-center justify-between mt-3">
        <div class="flex items-center gap-1.5">
          ${starsHtml(rating)}
          ${rating ? `<span class="text-xs text-neutral-400">${rating} (${event.reviews.length})</span>` : ""}
        </div>
        <span class="text-[11px] px-2 py-0.5 rounded-full border ${crowdColorClasses(event.crowdLevel)}">${event.crowdLevel} crowds</span>
      </div>
    </a>
  </div>`;
}

function toolbarHtml() {
  const continents = ["All", ...uniqueSorted(EVENTS.map((e) => e.continent))];
  const categories = ["All", ...uniqueSorted(EVENTS.map((e) => e.category))];
  const months = ["All", ...Array.from({ length: 12 }, (_, i) => String(i + 1))];

  const selectClass = "bg-neutral-900 border border-white/15 text-sm rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500/60";

  return `
  <div class="flex flex-col gap-3 mb-6">
    <div class="relative">
      <input id="search-input" type="text" placeholder="Search festivals, cities, or countries..."
        value="${escapeHtml(state.query)}"
        class="w-full bg-neutral-900 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60" />
      <span class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">🔎</span>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <select id="filter-continent" class="${selectClass}">
        ${continents.map((c) => `<option value="${c}" ${c === state.continent ? "selected" : ""}>${c === "All" ? "All continents" : c}</option>`).join("")}
      </select>
      <select id="filter-category" class="${selectClass}">
        ${categories.map((c) => `<option value="${escapeHtml(c)}" ${c === state.category ? "selected" : ""}>${c === "All" ? "All categories" : c}</option>`).join("")}
      </select>
      <select id="filter-month" class="${selectClass}">
        ${months.map((m) => `<option value="${m}" ${m === state.month ? "selected" : ""}>${m === "All" ? "Any month" : MONTH_NAMES[Number(m) - 1]}</option>`).join("")}
      </select>
      <div class="grow"></div>
      <select id="sort-select" class="${selectClass}">
        <option value="date" ${state.sort === "date" ? "selected" : ""}>Sort: Upcoming</option>
        <option value="rating" ${state.sort === "rating" ? "selected" : ""}>Sort: Highest rated</option>
        <option value="name" ${state.sort === "name" ? "selected" : ""}>Sort: A–Z</option>
      </select>
    </div>
  </div>`;
}

export function renderDiscover(root) {
  root.innerHTML = `
    <section class="mb-8">
      <h1 class="font-serif text-3xl sm:text-4xl">Discover the world's great cultural events</h1>
      <p class="text-neutral-400 mt-2 max-w-2xl">Search and filter significant festivals, celebrations, and rites from around the globe — then compare dates, reviews, and estimated flight costs to help pick your next trip.</p>
    </section>
    <div id="toolbar"></div>
    <div id="results-meta" class="text-sm text-neutral-400 mb-3"></div>
    <div id="event-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"></div>

    <div class="mt-10 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 sm:p-8 text-center">
      <div class="text-3xl mb-2">💡</div>
      <h2 class="font-serif text-xl sm:text-2xl">Know a festival we're missing?</h2>
      <p class="text-sm text-neutral-400 mt-2 max-w-lg mx-auto">The best celebrations are often the ones that aren't on every travel list. Tell us about a local tradition, rite, or festival worth the journey — we research every suggestion.</p>
      <a href="#/suggest" class="inline-block mt-4 px-5 py-2.5 rounded-full bg-amber-500 text-neutral-950 text-sm font-semibold hover:bg-amber-400 transition">Suggest a festival</a>
    </div>
  `;

  const toolbar = root.querySelector("#toolbar");
  const grid = root.querySelector("#event-grid");
  const meta = root.querySelector("#results-meta");

  function draw() {
    toolbar.innerHTML = toolbarHtml();
    const filtered = sortEvents(EVENTS.filter(matchesFilters));
    meta.textContent = `${filtered.length} event${filtered.length === 1 ? "" : "s"} found`;
    grid.innerHTML = filtered.length
      ? filtered.map(eventCardHtml).join("")
      : `<div class="col-span-full text-center py-16 text-neutral-500">No events match those filters. Try widening your search.</div>`;

    toolbar.querySelector("#search-input").addEventListener("input", (e) => {
      state.query = e.target.value;
      const filtered2 = sortEvents(EVENTS.filter(matchesFilters));
      meta.textContent = `${filtered2.length} event${filtered2.length === 1 ? "" : "s"} found`;
      grid.innerHTML = filtered2.length
        ? filtered2.map(eventCardHtml).join("")
        : `<div class="col-span-full text-center py-16 text-neutral-500">No events match those filters. Try widening your search.</div>`;
      bindGridEvents();
    });
    toolbar.querySelector("#filter-continent").addEventListener("change", (e) => { state.continent = e.target.value; draw(); });
    toolbar.querySelector("#filter-category").addEventListener("change", (e) => { state.category = e.target.value; draw(); });
    toolbar.querySelector("#filter-month").addEventListener("change", (e) => { state.month = e.target.value; draw(); });
    toolbar.querySelector("#sort-select").addEventListener("change", (e) => { state.sort = e.target.value; draw(); });

    bindGridEvents();
  }

  function bindGridEvents() {
    grid.querySelectorAll("[data-compare-toggle]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.getAttribute("data-compare-toggle");
        const result = toggleCompare(id);
        if (!result.ok) {
          alert(result.reason);
          return;
        }
        window.dispatchEvent(new CustomEvent("compare-changed"));
        const comparing = result.ids.includes(id);
        btn.textContent = comparing ? "✓" : "+";
        btn.classList.toggle("bg-amber-500", comparing);
        btn.classList.toggle("border-amber-400", comparing);
        btn.classList.toggle("text-neutral-950", comparing);
        btn.classList.toggle("bg-black/50", !comparing);
        btn.classList.toggle("border-white/20", !comparing);
        btn.classList.toggle("text-white", !comparing);
      });
    });
  }

  draw();
}
