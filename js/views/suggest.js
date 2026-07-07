import { escapeHtml } from "../utils.js";
import { submitSuggestion, isReviewsConfigured } from "../reviews-api.js";

export function renderSuggest(root) {
  root.innerHTML = `
    <section class="max-w-2xl mx-auto fade-in">
      <h1 class="font-serif text-3xl sm:text-4xl">Suggest a festival</h1>
      <p class="text-neutral-400 mt-2">Know a cultural celebration the world should see - especially one that isn't on every travel list? Tell us about it. Every suggestion is read by a human, and the best ones get fully researched and added to the catalog.</p>

      <div id="suggest-form-wrap" class="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"></div>
    </section>
  `;

  const wrap = root.querySelector("#suggest-form-wrap");

  if (!isReviewsConfigured()) {
    wrap.innerHTML = `<p class="text-sm text-neutral-400 text-center py-2">📮 Suggestions are coming soon - check back shortly.</p>`;
    return;
  }

  const inputClass = "w-full bg-neutral-900 border border-white/15 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/60";

  wrap.innerHTML = `
    <form id="suggest-form" class="space-y-4">
      <div>
        <label for="suggest-name" class="block text-sm text-neutral-300 mb-1.5">Festival or event name <span class="text-rose-400">*</span></label>
        <input id="suggest-name" type="text" maxlength="120" required placeholder="e.g. Kanamara Matsuri" class="${inputClass}" />
      </div>
      <div>
        <label for="suggest-location" class="block text-sm text-neutral-300 mb-1.5">Where does it happen? <span class="text-rose-400">*</span></label>
        <input id="suggest-location" type="text" maxlength="120" required placeholder="City / region and country" class="${inputClass}" />
      </div>
      <div>
        <label for="suggest-dates" class="block text-sm text-neutral-300 mb-1.5">When does it happen? <span class="text-neutral-500">(optional)</span></label>
        <input id="suggest-dates" type="text" maxlength="120" placeholder="e.g. First weekend of April, or 'follows the lunar calendar'" class="${inputClass}" />
      </div>
      <div>
        <label for="suggest-description" class="block text-sm text-neutral-300 mb-1.5">What makes it special? <span class="text-rose-400">*</span></label>
        <textarea id="suggest-description" rows="4" maxlength="2000" required
          placeholder="What happens, why it matters, anything a first-time visitor should know..." class="${inputClass}"></textarea>
      </div>
      <div>
        <label for="suggest-submitter" class="block text-sm text-neutral-300 mb-1.5">Your name <span class="text-neutral-500">(optional)</span></label>
        <input id="suggest-submitter" type="text" maxlength="80" placeholder="So we can credit you if it's added" class="${inputClass}" />
      </div>
      <div class="flex items-center gap-3 pt-1">
        <button type="submit" class="px-5 py-2.5 rounded-lg bg-amber-500 text-neutral-950 text-sm font-semibold hover:bg-amber-400 transition">Send suggestion</button>
        <span id="suggest-form-status" class="text-xs text-neutral-500"></span>
      </div>
    </form>`;

  wrap.querySelector("#suggest-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = wrap.querySelector("#suggest-form-status");
    const festivalName = wrap.querySelector("#suggest-name").value.trim();
    const location = wrap.querySelector("#suggest-location").value.trim();
    const dateInfo = wrap.querySelector("#suggest-dates").value.trim();
    const description = wrap.querySelector("#suggest-description").value.trim();
    const submitterName = wrap.querySelector("#suggest-submitter").value.trim();

    if (!festivalName || !location || description.length < 10) {
      status.textContent = "Please fill in the name, location, and a few sentences about the event.";
      status.className = "text-xs text-rose-400";
      return;
    }

    status.textContent = "Sending...";
    status.className = "text-xs text-neutral-500";
    const result = await submitSuggestion({ festivalName, location, dateInfo, description, submitterName });
    if (!result.ok) {
      status.textContent = result.error;
      status.className = "text-xs text-rose-400";
      return;
    }

    wrap.innerHTML = `
      <div class="text-center py-8">
        <div class="text-4xl mb-3">🎉</div>
        <h2 class="font-serif text-xl mb-2">Thank you${submitterName ? `, ${escapeHtml(submitterName)}` : ""}!</h2>
        <p class="text-sm text-neutral-400 max-w-sm mx-auto">Your suggestion for <strong class="text-neutral-200">${escapeHtml(festivalName)}</strong> has been received. If it makes the catalog, you helped put it on the map.</p>
        <a href="#/" class="inline-block mt-6 px-5 py-2.5 rounded-full bg-amber-500 text-neutral-950 text-sm font-semibold hover:bg-amber-400 transition">Back to Discover</a>
      </div>`;
  });
}
