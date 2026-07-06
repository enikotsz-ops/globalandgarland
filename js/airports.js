// Airport coordinates used only to derive mock flight distances/prices/durations.
export const AIRPORTS = {
  // Origins a traveler can pick from
  JFK: { city: "New York", country: "USA", lat: 40.640, lon: -73.779 },
  LAX: { city: "Los Angeles", country: "USA", lat: 33.942, lon: -118.408 },
  LHR: { city: "London", country: "UK", lat: 51.470, lon: -0.454 },
  YYZ: { city: "Toronto", country: "Canada", lat: 43.677, lon: -79.630 },
  SYD: { city: "Sydney", country: "Australia", lat: -33.946, lon: 151.177 },
  SIN: { city: "Singapore", country: "Singapore", lat: 1.364, lon: 103.991 },
  DXB: { city: "Dubai", country: "UAE", lat: 25.253, lon: 55.365 },
  GRU: { city: "São Paulo", country: "Brazil", lat: -23.435, lon: -46.473 },
  BOM: { city: "Mumbai", country: "India", lat: 19.089, lon: 72.865 },
  JNB: { city: "Johannesburg", country: "South Africa", lat: -26.139, lon: 28.246 },

  // Destinations near each event
  VCE: { city: "Venice", country: "Italy", lat: 45.505, lon: 12.352 },
  GIG: { city: "Rio de Janeiro", country: "Brazil", lat: -22.809, lon: -43.250 },
  OAX: { city: "Oaxaca City", country: "Mexico", lat: 17.000, lon: -96.727 },
  VLC: { city: "Valencia", country: "Spain", lat: 39.489, lon: -0.481 },
  DEL: { city: "Delhi", country: "India", lat: 28.556, lon: 77.100 },
  MUC: { city: "Munich", country: "Germany", lat: 48.353, lon: 11.786 },
  CNX: { city: "Chiang Mai", country: "Thailand", lat: 18.767, lon: 98.963 },
  CUZ: { city: "Cusco", country: "Peru", lat: -13.536, lon: -71.939 },
  IXD: { city: "Prayagraj", country: "India", lat: 25.440, lon: 81.734 },
  PEK: { city: "Beijing", country: "China", lat: 40.080, lon: 116.585 },
  MSY: { city: "New Orleans", country: "USA", lat: 29.993, lon: -90.258 },
  LSI: { city: "Shetland (Sumburgh)", country: "UK", lat: 59.879, lon: -1.296 },
  ADD: { city: "Addis Ababa", country: "Ethiopia", lat: 8.978, lon: 38.799 },
};

export const ORIGIN_CODES = ["JFK", "LAX", "LHR", "YYZ", "SYD", "SIN", "DXB", "GRU", "BOM", "JNB"];
