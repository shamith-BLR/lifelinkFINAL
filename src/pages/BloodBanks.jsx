import MapView from "../components/MapView.jsx";
import { BLOOD_BANKS } from "../data/donors.js";
import { AREAS } from "../data/areas.js";

export default function BloodBanks() {
  return (
    <>
      <h1>Nearby blood banks</h1>
      <p className="muted">10 fictional blood bank profiles with approximate map locations. Contact details are placeholders and must not be used.</p>
      <div className="split">
        <div className="map-box"><MapView center={AREAS[0]} banks={BLOOD_BANKS} zoom={11} /></div>
        <div className="list">
          {BLOOD_BANKS.map((b) => (
            <article className="card bank-card" key={b.id}>
              <div className="bank-heading"><strong>{b.name}</strong><span className="badge warn">Demo</span></div>
              <div className="muted">📍 {b.area} • {b.hours}</div>
              <div>📞 {b.phone}</div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
