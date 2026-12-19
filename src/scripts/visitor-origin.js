// Kürenin başlangıç noktası için önce izinli bölge, sonra saat dilimi, son olarak UTC farkı kullanılır.
import { loadVisitorGeo } from "./commerce-adapter.js";

// Yaygın saat dilimlerini temsil eden boylam ve enlemler.
const ZONES = {
  "America/New_York": [-74, 40.7],
  "America/Detroit": [-83, 42.3],
  "America/Toronto": [-79.4, 43.7],
  "America/Chicago": [-87.6, 41.9],
  "America/Denver": [-105, 39.7],
  "America/Phoenix": [-112, 33.4],
  "America/Los_Angeles": [-118.2, 34],
  "America/Anchorage": [-150, 61.2],
  "Pacific/Honolulu": [-157.8, 21.3],
  "America/Vancouver": [-123.1, 49.3],
  "America/Mexico_City": [-99.1, 19.4],
  "America/Bogota": [-74.1, 4.7],
  "America/Lima": [-77, -12],
  "America/Sao_Paulo": [-46.6, -23.5],
  "America/Argentina/Buenos_Aires": [-58.4, -34.6],
  "America/Santiago": [-70.7, -33.4],
  "America/Halifax": [-63.6, 44.6],
  "America/Puerto_Rico": [-66.1, 18.4],
  "Europe/London": [-0.1, 51.5],
  "Europe/Dublin": [-6.3, 53.3],
  "Europe/Lisbon": [-9.1, 38.7],
  "Europe/Madrid": [-3.7, 40.4],
  "Europe/Paris": [2.4, 48.9],
  "Europe/Brussels": [4.4, 50.8],
  "Europe/Amsterdam": [4.9, 52.4],
  "Europe/Berlin": [13.4, 52.5],
  "Europe/Zurich": [8.5, 47.4],
  "Europe/Rome": [12.5, 41.9],
  "Europe/Vienna": [16.4, 48.2],
  "Europe/Stockholm": [18.1, 59.3],
  "Europe/Oslo": [10.8, 59.9],
  "Europe/Copenhagen": [12.6, 55.7],
  "Europe/Warsaw": [21, 52.2],
  "Europe/Prague": [14.4, 50.1],
  "Europe/Budapest": [19, 47.5],
  "Europe/Athens": [23.7, 38],
  "Europe/Bucharest": [26.1, 44.4],
  "Europe/Sofia": [23.3, 42.7],
  "Europe/Kyiv": [30.5, 50.5],
  "Europe/Kiev": [30.5, 50.5],
  "Europe/Moscow": [37.6, 55.8],
  "Europe/Istanbul": [29, 41],
  "Asia/Istanbul": [29, 41],
  "Asia/Dubai": [55.3, 25.2],
  "Asia/Riyadh": [46.7, 24.7],
  "Asia/Tehran": [51.4, 35.7],
  "Asia/Baku": [49.9, 40.4],
  "Asia/Tbilisi": [44.8, 41.7],
  "Asia/Jerusalem": [35.2, 31.8],
  "Asia/Karachi": [67, 24.9],
  "Asia/Kolkata": [77.2, 28.6],
  "Asia/Calcutta": [77.2, 28.6],
  "Asia/Dhaka": [90.4, 23.8],
  "Asia/Bangkok": [100.5, 13.8],
  "Asia/Singapore": [103.8, 1.35],
  "Asia/Jakarta": [106.8, -6.2],
  "Asia/Shanghai": [121.5, 31.2],
  "Asia/Hong_Kong": [114.2, 22.3],
  "Asia/Taipei": [121.6, 25],
  "Asia/Seoul": [127, 37.6],
  "Asia/Tokyo": [139.7, 35.7],
  "Asia/Manila": [121, 14.6],
  "Asia/Almaty": [76.9, 43.2],
  "Asia/Tashkent": [69.2, 41.3],
  "Africa/Cairo": [31.2, 30],
  "Africa/Lagos": [3.4, 6.5],
  "Africa/Nairobi": [36.8, -1.3],
  "Africa/Johannesburg": [28, -26.2],
  "Africa/Casablanca": [-7.6, 33.6],
  "Africa/Addis_Ababa": [38.7, 9],
  "Australia/Sydney": [151.2, -33.9],
  "Australia/Melbourne": [145, -37.8],
  "Australia/Perth": [115.9, -32],
  "Pacific/Auckland": [174.8, -36.8],
};

function fromTimeZone() {
  let zone = "";
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {}
  if (ZONES[zone])
    return {
      longitude: ZONES[zone][0],
      latitude: ZONES[zone][1],
      source: "timezone",
    };
  // Saat dilimi tanınmazsa her saat için yaklaşık 15 derece boylam hesapla.
  const offsetMinutes = -new Date().getTimezoneOffset();
  const region = zone.split("/")[0];
  const latitude =
    {
      America: 30,
      Africa: 5,
      Australia: -28,
      Pacific: -15,
      Asia: 30,
      Europe: 48,
    }[region] ?? 35;
  return {
    longitude: Math.max(-170, Math.min(170, offsetMinutes / 4)),
    latitude,
    source: "offset",
  };
}

export async function visitorOrigin() {
  const precise = await loadVisitorGeo();
  return precise ? { ...precise, source: "geo" } : fromTimeZone();
}
