import { approxKm, hoursAgo } from "../lib/matching.js";

export default function DonorCard({ donor, children }) {
  const h = hoursAgo(donor.updatedAt);
  const fresh = h <= 24 ? "ok" : h <= 72 ? "warn" : "bad";
  return (
    <div className="card donor">
      <div className="donor-top">
        <span className="bg">{donor.group}</span>
        <strong>{donor.name}</strong>
        <span className="badge ok">✔ Consent given</span>
      </div>
      <div className="muted">
        📍 {donor.area} • ~{approxKm(donor.distanceKm ?? 0)} km away (approx.)
      </div>
      <div>
        <span className={"badge " + fresh}>Updated {h}h ago</span>{" "}
        <span className={"badge " + (donor.available ? "ok" : "bad")}>{donor.available ? "Available" : "Paused"}</span>
      </div>
      <div className="muted">Contact details are hidden until the donor accepts.</div>
      {children}
    </div>
  );
}
