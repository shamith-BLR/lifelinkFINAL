import MapView from "../components/MapView.jsx";
import { BLOOD_BANKS } from "../data/donors.js";
import { AREAS } from "../data/areas.js";

export default function BloodBanks() {
  return (
    <>
      <h1>Nearby blood banks</h1>
      <p className="muted">Sample entries for the demo. Replace with verified, official centre data.</p>
      <div className="split">
        <div className="map-box"><MapView center={AREAS[0]} banks={BLOOD_BANKS} zoom={11} /></div>
        <div className="list">
          {BLOOD_BANKS.map((b) => (
            <div className="card" key={b.id}>
              <strong>{b.name}</strong>
              <div className="muted">{b.area} • {b.hours}</div>
              <div>📞 {b.phone}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
