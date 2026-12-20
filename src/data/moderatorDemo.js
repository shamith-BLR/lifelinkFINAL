// Fictional demonstration records for the moderator dashboard. Not real people or live cases.
const ago = (hours) => new Date(Date.now() - hours * 3600000).toISOString();
export const DEMO_REPORTS = [
  { id: 'demo-rp-01', target: 'Donor profile · Aarav K.', reason: 'Availability may be outdated', at: ago(1), resolved: false },
  { id: 'demo-rp-02', target: 'Request · #LL-2048', reason: 'Duplicate blood request', at: ago(3), resolved: false },
  { id: 'demo-rp-03', target: 'Donor profile · Meera S.', reason: 'Incorrect service area', at: ago(6), resolved: false },
  { id: 'demo-rp-04', target: 'Community post · #CP-118', reason: 'Contains personal contact details', at: ago(9), resolved: false },
  { id: 'demo-rp-05', target: 'Request · #LL-2039', reason: 'Request details need verification', at: ago(15), resolved: true },
  { id: 'demo-rp-06', target: 'Donor profile · Karthik R.', reason: 'Consent confirmation requested', at: ago(22), resolved: false },
  { id: 'demo-rp-07', target: 'Community post · #CP-112', reason: 'Off-topic promotional content', at: ago(31), resolved: true },
];
export const DEMO_REQUESTS = [
  { id: 'demo-req-01', group: 'O+', hospital: 'Victoria Hospital', urgency: 'Critical', status: 'Responses received', createdAt: ago(1) },
  { id: 'demo-req-02', group: 'B+', hospital: 'Manipal Hospital', urgency: 'High', status: 'Open', createdAt: ago(2) },
  { id: 'demo-req-03', group: 'A−', hospital: 'Apollo Hospitals', urgency: 'Normal', status: 'Matched', createdAt: ago(4) },
  { id: 'demo-req-04', group: 'AB+', hospital: 'Fortis Hospital', urgency: 'High', status: 'Open', createdAt: ago(7) },
  { id: 'demo-req-05', group: 'O−', hospital: 'Narayana Health', urgency: 'Critical', status: 'In progress', createdAt: ago(11) },
  { id: 'demo-req-06', group: 'A+', hospital: 'St. John’s Medical College', urgency: 'Normal', status: 'Completed', createdAt: ago(19) },
];
