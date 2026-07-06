import { AIRPORTS } from "./airports.js";

const AIRLINES = [
  "AeroGlobal", "SkyBridge Airways", "Meridian Air", "NovaWorld Airlines",
  "Pacific Crown Air", "Atlas Connect", "Horizon Wing", "Starlane Airways",
];

function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Deterministic string -> seeded PRNG so the same search returns stable results.
function hashString(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function fmtTime(hoursFloat) {
  let h = Math.floor(hoursFloat) % 24;
  const m = Math.round((hoursFloat - Math.floor(hoursFloat)) * 60);
  const ampm = h >= 12 ? "PM" : "AM";
  let h12 = h % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

/**
 * Generates realistic-looking (but synthetic) round-trip flight options.
 * Deterministic per (originCode, destCode, dateLabel) so re-rendering doesn't
 * shuffle prices under the user.
 */
export function generateFlights(originCode, destCode, dateLabel) {
  const origin = AIRPORTS[originCode];
  const dest = AIRPORTS[destCode];
  if (!origin || !dest) return [];
  if (originCode === destCode) return [];

  const distanceKm = haversineKm(origin, dest);
  const rand = hashString(`${originCode}|${destCode}|${dateLabel}`);

  const numOptions = 5;
  const results = [];
  for (let i = 0; i < numOptions; i++) {
    const stops = i === 0 ? 0 : i <= 2 ? 1 : 2;
    const airline = AIRLINES[Math.floor(rand() * AIRLINES.length)];
    const jitter = 0.85 + rand() * 0.4;
    const stopDiscount = stops === 0 ? 1.18 : stops === 1 ? 0.95 : 0.8;
    const basePrice = 55 + distanceKm * 0.1;
    const price = Math.round(basePrice * stopDiscount * jitter / 5) * 5;

    const cruiseHours = distanceKm / 800;
    const layoverHours = stops * (1.2 + rand() * 2.3);
    const durationHours = cruiseHours + layoverHours + rand() * 0.6;

    const departHour = rand() * 24;
    const arriveHour = departHour + durationHours;

    results.push({
      airline,
      stops,
      price,
      currency: "USD",
      durationHours: Math.round(durationHours * 10) / 10,
      departTime: fmtTime(departHour),
      arriveTime: fmtTime(arriveHour),
      distanceKm: Math.round(distanceKm),
    });
  }

  return results.sort((a, b) => a.price - b.price);
}

export function cheapestFlightPrice(originCode, destCode, dateLabel) {
  const flights = generateFlights(originCode, destCode, dateLabel);
  if (!flights.length) return null;
  return Math.min(...flights.map((f) => f.price));
}
