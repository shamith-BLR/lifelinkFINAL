// Distance + blood-group preference + freshness ranking.
// IMPORTANT: this is a coordination aid, NOT clinical clearance.

// recipient group -> donor groups that are commonly compatible (red cells)
export const COMPAT = {
  "A+": ["A+", "A-", "O+", "O-"],
  "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"],
  "O-": ["O-"],
};

export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Round to nearest 0.5 km so exact positions can't be inferred
export const approxKm = (km) => Math.max(0.5, Math.round(km * 2) / 2);

export function hoursAgo(iso) {
  return Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 3600000));
}

export function findMatches(donors, { group, center, radiusKm, availableOnly = true, exactOnly = false }) {
  const allowed = exactOnly ? [group] : COMPAT[group] || [group];
  return donors
    .filter((d) => d.consent) // Filter 4: opted in
    .filter((d) => allowed.includes(d.group)) // Filter 1: group
    .filter((d) => !availableOnly || d.available) // Filter 3: available
    .map((d) => ({ ...d, distanceKm: haversineKm(center.lat, center.lng, d.lat, d.lng) }))
    .filter((d) => d.distanceKm <= radiusKm) // Filter 2: radius
    .map((d) => {
      const exact = d.group === group ? 0 : 3; // prefer exact group
      const fresh = Math.min(hoursAgo(d.updatedAt) / 24, 5); // staler = worse
      return { ...d, score: d.distanceKm + exact + fresh };
    })
    .sort((a, b) => a.score - b.score);
}
