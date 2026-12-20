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

// FICTIONAL DEMO BLOOD BANKS. Names, phone numbers and coordinates are invented/approximate.
export const BLOOD_BANKS = [
  { id: "b1", name: "LifeSpring Blood Centre (Demo)", area: "Rajarajeshwari Nagar", lat: 12.9265, lng: 77.5190, phone: "+91 90000 10001", hours: "24 x 7" },
  { id: "b2", name: "RedDrop Community Blood Bank (Demo)", area: "Jayanagar", lat: 12.9290, lng: 77.5850, phone: "+91 90000 10002", hours: "8 AM - 8 PM" },
  { id: "b3", name: "PulseCare Blood Services (Demo)", area: "Indiranagar", lat: 12.9740, lng: 77.6380, phone: "+91 90000 10003", hours: "24 x 7" },
  { id: "b4", name: "HopeLine Blood Centre (Demo)", area: "Malleshwaram", lat: 13.0060, lng: 77.5700, phone: "+91 90000 10004", hours: "9 AM - 7 PM" },
  { id: "b5", name: "VitalBridge Blood Bank (Demo)", area: "Koramangala", lat: 12.9352, lng: 77.6245, phone: "+91 90000 10005", hours: "24 x 7" },
  { id: "b6", name: "CareCircle Blood Centre (Demo)", area: "Whitefield", lat: 12.9698, lng: 77.7500, phone: "+91 90000 10006", hours: "8 AM - 9 PM" },
  { id: "b7", name: "LifeLink Donor Hub (Demo)", area: "Yeshwanthpur", lat: 13.0280, lng: 77.5400, phone: "+91 90000 10007", hours: "9 AM - 6 PM" },
  { id: "b8", name: "Kindred Blood Services (Demo)", area: "HSR Layout", lat: 12.9116, lng: 77.6389, phone: "+91 90000 10008", hours: "24 x 7" },
  { id: "b9", name: "RedOak Blood Centre (Demo)", area: "Hebbal", lat: 13.0358, lng: 77.5970, phone: "+91 90000 10009", hours: "8 AM - 8 PM" },
  { id: "b10", name: "Unity Blood Bank (Demo)", area: "Banashankari", lat: 12.9255, lng: 77.5640, phone: "+91 90000 10010", hours: "9 AM - 8 PM" },
];
