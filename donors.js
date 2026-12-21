// DEMO DIRECTORY: facility names are drawn from public Bengaluru listings.
// Map coordinates are approximate area pins. Call ahead to confirm availability,
// operating hours and current contact details before visiting.
const h = (n) => new Date(Date.now() - n * 3600 * 1000).toISOString();

// How long ago (in hours) each demo donor "last updated". The store re-applies these on every
// load so the "Updated Xh ago" tag stays between ~1 and 10 hours instead of growing stale.
export const SEED_AGE_HOURS = { d1: 2, d2: 5, d3: 9, d4: 7, d5: 10, d6: 4, d7: 8, d8: 3, d9: 10, d10: 6 };

export const SEED_DONORS = [
  { id: "d1", name: "Aarav K.", group: "O+", area: "Rajarajeshwari Nagar", lat: 12.9290, lng: 77.5170, available: true, consent: true, updatedAt: h(2) },
  { id: "d2", name: "Meera S.", group: "A+", area: "Kengeri", lat: 12.9120, lng: 77.4870, available: true, consent: true, updatedAt: h(5) },
  { id: "d3", name: "Rohan P.", group: "B+", area: "Jayanagar", lat: 12.9320, lng: 77.5800, available: true, consent: true, updatedAt: h(9) },
  { id: "d4", name: "Divya N.", group: "O-", area: "Basavanagudi", lat: 12.9440, lng: 77.5720, available: true, consent: true, updatedAt: h(7) },
  { id: "d5", name: "Karthik R.", group: "AB+", area: "Koramangala", lat: 12.9370, lng: 77.6200, available: false, consent: true, updatedAt: h(10) },
  { id: "d6", name: "Sneha M.", group: "A-", area: "Indiranagar", lat: 12.9700, lng: 77.6390, available: true, consent: true, updatedAt: h(4) },
  { id: "d7", name: "Vikram T.", group: "B-", area: "Malleshwaram", lat: 13.0010, lng: 77.5730, available: true, consent: true, updatedAt: h(8) },
  { id: "d8", name: "Anjali H.", group: "O+", area: "Yeshwanthpur", lat: 13.0260, lng: 77.5440, available: true, consent: true, updatedAt: h(3) },
  { id: "d9", name: "Suresh G.", group: "A+", area: "Rajarajeshwari Nagar", lat: 12.9250, lng: 77.5130, available: true, consent: true, updatedAt: h(10) },
  { id: "d10", name: "Pooja L.", group: "B+", area: "Kengeri", lat: 12.9160, lng: 77.4810, available: true, consent: true, updatedAt: h(6) },
];

// Public facility directory for demonstration. Pins indicate approximate areas,
// not surveyed entrance coordinates. Contact and stock status are not live.
export const BLOOD_BANKS = [
  { id: "b1", name: "Indian Red Cross Society Blood Centre", area: "Race Course Road", address: "26, Red Cross Bhavan, Race Course Road, Bengaluru – 560001", lat: 12.9842, lng: 77.5800, phone: "080-22268435" },
  { id: "b2", name: "Rashtrotthana Blood Centre", area: "Gavipuram / Basavanagudi", address: "Jain Bhavan, Gavipuram Guttahalli, Bengaluru – 560004", lat: 12.9510, lng: 77.5680, phone: "080-26608870" },
  { id: "b3", name: "Bangalore Lions Service Trust – Lions Blood Bank", area: "Vasanth Nagar", address: "Millers Road, Vasanth Nagar, Bengaluru – 560052", lat: 12.9890, lng: 77.5940, phone: "080-22266807" },
  { id: "b4", name: "Jeeva Voluntary Blood Bank", area: "Chamarajpet", address: "Chamarajpet, Bengaluru – 560018", lat: 12.9590, lng: 77.5630, phone: "080-26500736" },
  { id: "b5", name: "Jayadeva Institute Blood Bank", area: "Jayanagar / BTM", address: "9th Block, Bannerghatta Road, Bengaluru – 560069", lat: 12.9180, lng: 77.5990, phone: "080-26534600" },
  { id: "b6", name: "M. S. Ramaiah Medical Hospital Blood Bank", area: "Mathikere", address: "New BEL Road, MSR Nagar, Mathikere, Bengaluru – 560054", lat: 13.0300, lng: 77.5680, phone: "080-23606545" },
  { id: "b7", name: "Grace Blood Bank", area: "Ganga Nagar", address: "CBI Road, Ganga Nagar, Bengaluru – 560032", lat: 13.0250, lng: 77.5900, phone: "080-23336608" },
  { id: "b8", name: "Navarang Blood Bank & Diagnostic Laboratory", area: "Rajajinagar", address: "2nd Stage, Rajajinagar, Bengaluru – 560010", lat: 13.0100, lng: 77.5550, phone: "080-23521233" },
  { id: "b9", name: "Naveen Blood Bank", area: "Jayanagar", address: "30th Cross, 4th Block East, Bengaluru – 560041", lat: 12.9250, lng: 77.5830, phone: "080-26341907" },
  { id: "b10", name: "Rotary Udyog Red Cross Blood Bank", area: "Peenya", address: "19, 2nd Main Road, Peenya 1st Stage, Bengaluru – 560058", lat: 13.0300, lng: 77.5190, phone: "080-40982008" },
];
