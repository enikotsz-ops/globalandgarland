import { renderDiscover } from "./views/discover.js";
import { renderDetail } from "./views/detail.js";
import { renderCompare } from "./views/compare.js";
import { getCompareIds } from "./utils.js";
import { CONFIG } from "./config.js";

const appEl = document.getElementById("app");
const compareBadge = document.getElementById("compare-badge");

function setupDonateLinks() {
  const links = [document.getElementById("donate-link"), document.getElementById("donate-link-footer")];
  links.forEach((link) => {
    if (!link) return;
    if (CONFIG.STRIPE_PAYMENT_LINK) {
      link.href = CONFIG.STRIPE_PAYMENT_LINK;
    } else {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Donations are coming soon — thanks for wanting to support the project!");
      });
    }
  });
}

function updateCompareBadge() {
  const count = getCompareIds().length;
  if (count > 0) {
    compareBadge.textContent = String(count);
    compareBadge.classList.remove("hidden");
    compareBadge.classList.add("flex");
  } else {
    compareBadge.classList.add("hidden");
    compareBadge.classList.remove("flex");
  }
}

function updateActiveNav(route) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive =
      (route.name === "discover" && link.dataset.nav === "discover") ||
      (route.name === "compare" && link.dataset.nav === "compare");
    link.classList.toggle("active", isActive);
  });
}

function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  const [path, id] = hash.split("/");
  if (!path) return { name: "discover" };
  if (path === "event" && id) return { name: "detail", id };
  if (path === "compare") return { name: "compare" };
  return { name: "discover" };
}

function render() {
  const route = parseHash();
  updateActiveNav(route);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  if (route.name === "detail") {
    renderDetail(appEl, route.id);
  } else if (route.name === "compare") {
    renderCompare(appEl);
  } else {
    renderDiscover(appEl);
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("compare-changed", updateCompareBadge);
window.addEventListener("DOMContentLoaded", () => {
  updateCompareBadge();
  setupDonateLinks();
  render();
});
