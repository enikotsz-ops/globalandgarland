export function starsHtml(rating, sizeClass = "text-sm") {
  if (rating == null) return `<span class="${sizeClass} text-neutral-500">No reviews yet</span>`;
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let out = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) out += "★";
    else if (i === full && half) out += "★";
    else out += `<span class="star-track">★</span>`;
  }
  return `<span class="${sizeClass} text-amber-400 tracking-tight">${out}</span>`;
}

export function eventImageHtml(event, { className = "", iconSizeClass = "text-6xl" } = {}) {
  const grad = event.gradient || "from-neutral-700 to-neutral-900";
  const fallback = `
    <div class="absolute inset-0 bg-gradient-to-br ${grad} event-image-fallback">
      <span class="${iconSizeClass} opacity-90 drop-shadow-lg">${event.categoryIcon || "🌍"}</span>
    </div>`;
  const img = event.image && event.image.url
    ? `<img src="${event.image.url}" alt="${escapeHtml(event.name)}"
         class="absolute inset-0 w-full h-full object-cover"
         loading="lazy"
         onerror="this.remove()" />`
    : "";
  const credit = event.image && event.image.url && event.image.credit
    ? `<div class="absolute bottom-1.5 right-2 text-[10px] text-white/70 bg-black/40 px-1.5 py-0.5 rounded z-10">${escapeHtml(event.image.credit)}</div>`
    : "";
  return `<div class="relative overflow-hidden ${className}">${fallback}${img}${credit}</div>`;
}

export function crowdColorClasses(level) {
  switch (level) {
    case "Low": return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Medium": return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    case "High": return "bg-amber-500/15 text-amber-300 border-amber-500/30";
    case "Extreme": return "bg-rose-500/15 text-rose-300 border-rose-500/30";
    default: return "bg-neutral-500/15 text-neutral-300 border-neutral-500/30";
  }
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function formatUSD(n) {
  return `$${Number(n).toLocaleString("en-US")}`;
}

// --- Compare tray (localStorage-backed) ---
const COMPARE_KEY = "cef_compare_ids";
const MAX_COMPARE = 4;

export function getCompareIds() {
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isComparing(id) {
  return getCompareIds().includes(id);
}

export function toggleCompare(id) {
  let ids = getCompareIds();
  if (ids.includes(id)) {
    ids = ids.filter((x) => x !== id);
  } else {
    if (ids.length >= MAX_COMPARE) {
      return { ok: false, ids, reason: `You can compare up to ${MAX_COMPARE} events at once.` };
    }
    ids = [...ids, id];
  }
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
  return { ok: true, ids };
}

export function removeFromCompare(id) {
  const ids = getCompareIds().filter((x) => x !== id);
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids));
  return ids;
}

export function clearCompare() {
  localStorage.removeItem(COMPARE_KEY);
}

export const MAX_COMPARE_COUNT = MAX_COMPARE;
