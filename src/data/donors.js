// SAMPLE / SEEDED DATA ONLY. Not real people. Coordinates are deliberately approximate.
const h = (n) => new Date(Date.now() - n * 3600 * 1000).toISOString();

export const SEED_DONORS = [
  { id: "d1", name: "Aarav K.", group: "O+", area: "Rajarajeshwari Nagar", lat: 12.9290, lng: 77.5170, available: true, consent: true, updatedAt: h(2) },
  { id: "d2", name: "Meera S.", group: "A+", area: "Kengeri", lat: 12.9120, lng: 77.4870, available: true, consent: true, updatedAt: h(5) },
  { id: "d3", name: "Rohan P.", group: "B+", area: "Jayanagar", lat: 12.9320, lng: 77.5800, available: true, consent: true, updatedAt: h(30) },
  { id: "d4", name: "Divya N.", group: "O-", area: "Basavanagudi", lat: 12.9440, lng: 77.5720, available: true, consent: true, updatedAt: h(12) },
  { id: "d5", name: "Karthik R.", group: "AB+", area: "Koramangala", lat: 12.9370, lng: 77.6200, available: false, consent: true, updatedAt: h(70) },
  { id: "d6", name: "Sneha M.", group: "A-", area: "Indiranagar", lat: 12.9700, lng: 77.6390, available: true, consent: true, updatedAt: h(8) },
  { id: "d7", name: "Vikram T.", group: "B-", area: "Malleshwaram", lat: 13.0010, lng: 77.5730, available: true, consent: true, updatedAt: h(20) },
  { id: "d8", name: "Anjali H.", group: "O+", area: "Yeshwanthpur", lat: 13.0260, lng: 77.5440, available: true, consent: true, updatedAt: h(3) },
  { id: "d9", name: "Suresh G.", group: "A+", area: "Rajarajeshwari Nagar", lat: 12.9250, lng: 77.5130, available: true, consent: true, updatedAt: h(48) },
  { id: "d10", name: "Pooja L.", group: "B+", area: "Kengeri", lat: 12.9160, lng: 77.4810, available: true, consent: true, updatedAt: h(6) },
];

// SAMPLE blood banks - replace with verified official data before any real use.
export const BLOOD_BANKS = [
  { id: "b1", name: "Sample Blood Centre - RR Nagar", area: "Rajarajeshwari Nagar", lat: 12.9265, lng: 77.5190, phone: "000-000-0001", hours: "24 x 7" },
  { id: "b2", name: "Sample Blood Centre - Jayanagar", area: "Jayanagar", lat: 12.9290, lng: 77.5850, phone: "000-000-0002", hours: "8 AM - 8 PM" },
  { id: "b3", name: "Sample Blood Centre - Indiranagar", area: "Indiranagar", lat: 12.9740, lng: 77.6380, phone: "000-000-0003", hours: "24 x 7" },
];
