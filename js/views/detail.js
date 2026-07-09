import { getEventById, averageRating } from "../data.js";
import {
  starsHtml, eventImageHtml, crowdColorClasses,
  escapeHtml, isComparing, toggleCompare,
} from "../utils.js";
import { fetchReviews, submitReview, isReviewsConfigured } from "../reviews-api.js";

function factPill(label, value, extraClass = "") {
  return `
  <div class="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 ${extraClass}">
    <div class="text-[11px] uppercase tracking-wide text-neutral-500">${label}</div>
    <div class="text-sm font-medium mt-0.5">${value}</div>
  </div>`;
}

function reviewCardHtml(review, isSample = false) {
  const initials = review.author.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  const sampleBadge = isSample
    ? `<span class="ml-1.5 text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded bg-white/10 text-neutral-400 align-middle" title="An illustrative example written by our editors - not a visitor submission">Sample</span>`
    : "";
  return `
  <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-full ${isSample ? "bg-white/10 text-neutral-300" : "bg-fuchsia-500/20 text-fuchsia-200"} flex items-center justify-center text-xs font-semibold">${initials}</div>
        <div>
          <div class="text-sm font-medium">${escapeHtml(review.author)}${sampleBadge}</div>
          <div class="text-[11px] text-neutral-500">Visited ${review.year}</div>
        </div>
      </div>
      ${starsHtml(review.rating, "text-xs")}
    </div>
    <p class="text-sm text-neutral-300 mt-2.5 leading-relaxed">${escapeHtml(review.comment)}</p>
  </div>`;
}

export function renderDetail(root, id) {
  const event = getEventById(id);
  if (!event) {
    root.innerHTML = `
      <div class="text-center py-20">
        <p class="text-neutral-400">We couldn't find that event.</p>
        <a href="#/" class="inline-block mt-4 text-amber-400 hover:underline">← Back to Discover</a>
      </div>`;
    return;
  }

  const rating = averageRating(event);
  const comparing = isComparing(event.id);

  root.innerHTML = `
    <a href="#/" class="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white mb-4">← Back to Discover</a>

    ${eventImageHtml(event, { className: "h-56 sm:h-80 w-full rounded-2xl", iconSizeClass: "text-8xl" })}

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
      <div class="lg:col-span-2">
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <span class="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10">${event.categoryIcon} ${escapeHtml(event.category)}</span>
            <h1 class="font-serif text-3xl sm:text-4xl mt-3">${escapeHtml(event.shortName)}</h1>
            <p class="text-neutral-400 mt-1">${escapeHtml(event.city)}, ${escapeHtml(event.country)}</p>
          </div>
          <button id="compare-toggle-btn"
            class="shrink-0 px-3.5 py-2 rounded-full text-sm font-medium border transition
            ${comparing ? "bg-amber-500 border-amber-400 text-neutral-950" : "border-white/20 hover:bg-white/10"}">
            ${comparing ? "✓ Added to Compare" : "+ Add to Compare"}
          </button>
        </div>

        <div class="flex items-center gap-2 mt-4">
          ${starsHtml(rating)}
          ${rating ? `<span class="text-sm text-neutral-400">${rating} · ${event.reviews.length} reviews</span>` : ""}
        </div>

        <p class="text-neutral-200 leading-relaxed mt-5">${escapeHtml(event.description)}</p>

        <h2 class="font-serif text-xl mt-7 mb-2">Why it matters</h2>
        <p class="text-neutral-300 leading-relaxed">${escapeHtml(event.significance)}</p>

        <h2 class="font-serif text-xl mt-7 mb-3">Highlights</h2>
        <ul class="space-y-2">
          ${event.highlights.map((h) => `<li class="flex gap-2 text-neutral-300 text-sm"><span class="text-amber-400 shrink-0">✦</span><span>${escapeHtml(h)}</span></li>`).join("")}
        </ul>

        <h2 class="font-serif text-xl mt-7 mb-3">Good to know before you go</h2>
        <ul class="space-y-2">
          ${event.tips.map((t) => `<li class="flex gap-2 text-neutral-300 text-sm"><span class="text-sky-400 shrink-0">ℹ</span><span>${escapeHtml(t)}</span></li>`).join("")}
        </ul>
      </div>

      <div class="space-y-3">
        ${factPill("Dates", escapeHtml(event.dateLabel))}
        <div class="grid grid-cols-2 gap-3">
          ${factPill("Crowd level", `<span class="px-2 py-0.5 rounded-full border ${crowdColorClasses(event.crowdLevel)} text-xs">${event.crowdLevel}</span>`)}
          ${factPill("Typical cost", event.costLevel)}
        </div>
        ${factPill("Best for", event.bestFor.map((t) => `<span class="inline-block text-xs px-2 py-0.5 rounded-full bg-white/10 mr-1 mt-1">${escapeHtml(t)}</span>`).join(""))}
        <a href="#reviews-section" class="block text-center rounded-xl border border-white/15 text-sm font-medium py-2.5 hover:bg-white/10 transition">💬 Read reviews ↓</a>
      </div>
    </div>

    <section id="flights-widget" class="mt-12 scroll-mt-20">
      <div class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center">
        <div class="text-3xl mb-2">✈️</div>
        <h2 class="font-serif text-xl mb-1">Flight search - coming soon</h2>
        <p class="text-sm text-neutral-500 max-w-md mx-auto">We're working on live flight prices to ${escapeHtml(event.city)}. Check back soon, or search your usual flight site in the meantime.</p>
      </div>
    </section>

    <section id="reviews-section" class="mt-12 scroll-mt-20">
      <div class="flex items-center justify-between mb-1 flex-wrap gap-2">
        <h2 class="font-serif text-2xl">Traveler reviews</h2>
        <div id="reviews-summary" class="flex items-center gap-2">
          ${rating ? `${starsHtml(rating)}<span class="text-sm text-neutral-400">${rating} average · ${event.reviews.length} reviews</span>` : ""}
        </div>
      </div>
      <p class="text-xs text-neutral-500 mb-4">Reviews marked "Sample" are illustrative examples written by our editors. Unmarked reviews are real visitor submissions.</p>

      <div id="review-form-wrap" class="mb-6 rounded-xl border border-white/10 bg-white/[0.03] p-4"></div>

      <div id="reviews-list" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${event.reviews.map((r) => reviewCardHtml(r, true)).join("")}
      </div>
    </section>
  `;

  renderReviewForm(root, event);
  loadRealReviews(root, event);

  root.querySelector("#compare-toggle-btn").addEventListener("click", (btn) => {
    const button = root.querySelector("#compare-toggle-btn");
    const result = toggleCompare(event.id);
    if (!result.ok) {
      alert(result.reason);
      return;
    }
    window.dispatchEvent(new CustomEvent("compare-changed"));
    const nowComparing = result.ids.includes(event.id);
    button.textContent = nowComparing ? "✓ Added to Compare" : "+ Add to Compare";
    button.classList.toggle("bg-amber-500", nowComparing);
    button.classList.toggle("border-amber-400", nowComparing);
    button.classList.toggle("text-neutral-950", nowComparing);
    button.classList.toggle("border-white/20", !nowComparing);
  });
}

function renderReviewForm(root, event) {
  const wrap = root.querySelector("#review-form-wrap");
  if (!wrap) return;

  if (!isReviewsConfigured()) {
    wrap.innerHTML = `
      <p class="text-sm text-neutral-400 text-center py-1">💬 Posting your own review is coming soon - for now, enjoy reviews from our community below.</p>`;
    return;
  }

  wrap.innerHTML = `
    <h3 class="font-serif text-lg mb-3">Share your experience</h3>
    <form id="review-form" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input id="review-author" type="text" placeholder="Your name" maxlength="80" required
          class="bg-neutral-900 border border-white/15 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60" />
        <input id="review-year" type="number" placeholder="Year visited (optional)" min="2000" max="2100"
          class="bg-neutral-900 border border-white/15 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60" />
      </div>
      <div class="flex items-center gap-1">
        ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}" class="text-2xl text-amber-400 transition">★</button>`).join("")}
        <input type="hidden" id="review-rating" value="5" />
      </div>
      <textarea id="review-comment" rows="3" maxlength="2000" required placeholder="What should other travelers know?"
        class="w-full bg-neutral-900 border border-white/15 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60"></textarea>
      <div class="flex items-center gap-3">
        <button type="submit" class="px-4 py-2 rounded-lg bg-amber-500 text-neutral-950 text-sm font-semibold hover:bg-amber-400 transition">Post review</button>
        <span id="review-form-status" class="text-xs text-neutral-500"></span>
      </div>
    </form>`;

  const starButtons = wrap.querySelectorAll("[data-star]");
  const ratingInput = wrap.querySelector("#review-rating");

  function paintStars(n) {
    starButtons.forEach((b) => {
      b.classList.toggle("text-amber-400", Number(b.dataset.star) <= n);
      b.classList.toggle("text-neutral-600", Number(b.dataset.star) > n);
    });
  }
  paintStars(5);
  starButtons.forEach((b) => b.addEventListener("click", () => {
    ratingInput.value = b.dataset.star;
    paintStars(Number(b.dataset.star));
  }));

  wrap.querySelector("#review-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = wrap.querySelector("#review-form-status");
    const author = wrap.querySelector("#review-author").value.trim();
    const comment = wrap.querySelector("#review-comment").value.trim();
    const visitedYear = Number(wrap.querySelector("#review-year").value) || null;
    const rating = Number(ratingInput.value);

    if (!author || comment.length < 5) {
      status.textContent = "Please add your name and a few words about your experience.";
      status.className = "text-xs text-rose-400";
      return;
    }

    status.textContent = "Posting...";
    status.className = "text-xs text-neutral-500";
    const result = await submitReview(event.id, { author, rating, comment, visitedYear });
    if (!result.ok) {
      status.textContent = result.error;
      status.className = "text-xs text-rose-400";
      return;
    }
    status.textContent = "Thanks for sharing!";
    status.className = "text-xs text-emerald-400";
    wrap.querySelector("#review-form").reset();
    paintStars(5);
    ratingInput.value = 5;
    loadRealReviews(root, event);
  });
}

async function loadRealReviews(root, event) {
  const realReviews = await fetchReviews(event.id);
  if (!root.isConnected) return;
  if (!realReviews.length) return;

  const combined = [...realReviews, ...event.reviews];
  const avg = Math.round((combined.reduce((a, r) => a + r.rating, 0) / combined.length) * 10) / 10;

  const list = root.querySelector("#reviews-list");
  const summary = root.querySelector("#reviews-summary");
  if (list) {
    list.innerHTML =
      realReviews.map((r) => reviewCardHtml(r, false)).join("") +
      event.reviews.map((r) => reviewCardHtml(r, true)).join("");
  }
  if (summary) summary.innerHTML = `${starsHtml(avg)}<span class="text-sm text-neutral-400">${avg} average · ${combined.length} reviews</span>`;
}
