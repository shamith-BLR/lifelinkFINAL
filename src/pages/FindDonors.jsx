import { useMemo, useState } from "react";
import MapView from "../components/MapView.jsx";
import DonorCard from "../components/DonorCard.jsx";
import Disclaimer from "../components/Disclaimer.jsx";
import { AREAS, BLOOD_GROUPS } from "../data/areas.js";
import { findMatches } from "../lib/matching.js";
import { useStore } from "../lib/store.jsx";

export default function FindDonors() {
  const { donors, addReport } = useStore();
  const [group, setGroup] = useState("O+");
  const [areaName, setAreaName] = useState(AREAS[0].name);
  const [radius, setRadius] = useState(10);
  const [availableOnly, setAvailableOnly] = useState(true);
  const [exactOnly, setExactOnly] = useState(false);
  const [msg, setMsg] = useState("");

  const center = AREAS.find((a) => a.name === areaName);
  const matches = useMemo(
    () => findMatches(donors, { group, center, radiusKm: radius, availableOnly, exactOnly }),
    [donors, group, center, radius, availableOnly, exactOnly]
  );

  return (
    <>
      <h1>Find donors</h1>
      <div className="filters">
        <label>Blood group needed
          <select value={group} onChange={(e) => setGroup(e.target.value)}>
            {BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>Area
          <select value={areaName} onChange={(e) => setAreaName(e.target.value)}>
            {AREAS.map((a) => <option key={a.name}>{a.name}</option>)}
          </select>
        </label>
        <label>Radius: {radius} km
          <input type="range" min="2" max="30" value={radius} onChange={(e) => setRadius(+e.target.value)} />
        </label>
        <label className="check"><input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} />Available only</label>
        <label className="check"><input type="checkbox" checked={exactOnly} onChange={(e) => setExactOnly(e.target.checked)} />Exact group only</label>
      </div>

      <div className="split">
        <div className="map-box">
          <MapView center={center} radiusKm={radius} donors={matches} zoom={radius > 15 ? 10 : 11} />
        </div>
        <div className="list">
          <strong>{matches.length} potential donor(s) found</strong>
          {matches.length === 0 && <p className="muted">No matches. Try a larger radius or turn off “Available only”.</p>}
          {matches.map((d) => (
            <DonorCard key={d.id} donor={d}>
              <div className="row">
                <button className="btn small" onClick={() => setMsg(`Contact request sent to ${d.name}. Details are shared only if they accept.`)}>Request contact</button>
                <button className="btn ghost small" onClick={() => { addReport({ target: d.id, reason: "Reported from search results" }); setMsg("Report sent to moderators."); }}>Report</button>
              </div>
            </DonorCard>
          ))}
        </div>
      </div>
      {msg && <div className="disclaimer">{msg}</div>}
      <Disclaimer />
    </>
  );
}
