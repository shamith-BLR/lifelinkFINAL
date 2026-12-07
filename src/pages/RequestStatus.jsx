import { useParams, Link } from "react-router-dom";
import { useStore } from "../lib/store.jsx";
import { AREAS } from "../data/areas.js";
import { findMatches } from "../lib/matching.js";
import MapView from "../components/MapView.jsx";
import DonorCard from "../components/DonorCard.jsx";
import Disclaimer from "../components/Disclaimer.jsx";

const FLOW = ["Open", "Responses received", "Fulfilled"];

export default function RequestStatus() {
  const { id } = useParams();
  const { requests, donors, updateRequest, respond } = useStore();
  const req = requests.find((r) => r.id === id);
  if (!req) return <p>Request not found. <Link to="/request">Create one</Link></p>;

  const center = AREAS.find((a) => a.name === req.area) || AREAS[0];
  const matches = findMatches(donors, { group: req.group, center, radiusKm: 15 });
  const closed = req.status === "Fulfilled" || req.status === "Cancelled";

  return (
    <>
      <h1>Request: {req.group} • {req.units} unit(s)</h1>
      <p className="muted">{req.hospital}, {req.area} • {req.urgency}</p>

      <div className="stepper">
        {FLOW.map((s) => <span key={s} className={req.status === s ? "on" : ""}>{s}</span>)}
        {req.status === "Cancelled" && <span className="on">Cancelled</span>}
      </div>

      {!closed && (
        <div className="row" style={{ marginBottom: 12 }}>
          <button className="btn" onClick={() => updateRequest(id, { status: "Fulfilled" })}>Mark fulfilled</button>
          <button className="btn secondary" onClick={() => updateRequest(id, { status: "Cancelled" })}>Cancel request</button>
        </div>
      )}
      {req.status === "Fulfilled" && <div className="disclaimer">Please confirm the donation through the hospital / authorised blood service.</div>}

      <div className="split">
        <div className="map-box"><MapView center={center} radiusKm={15} donors={matches} zoom={11} /></div>
        <div className="list">
          <strong>{matches.length} potential donor(s)</strong>
          {matches.map((d) => {
            const resp = req.responses.find((r) => r.donorId === d.id);
            return (
              <DonorCard key={d.id} donor={d}>
                {resp ? (
                  <span className={"badge " + (resp.answer === "accepted" ? "ok" : "bad")}>
                    Donor {resp.answer}{resp.answer === "accepted" ? ` • contact: shared via consented handoff` : ""}
                  </span>
                ) : (
                  !closed && (
                    <div className="row">
                      {/* Demo only: simulates the donor's reply */}
                      <button className="btn small" onClick={() => respond(id, d.id, "accepted")}>Simulate: accept</button>
                      <button className="btn ghost small" onClick={() => respond(id, d.id, "declined")}>Simulate: decline</button>
                    </div>
                  )
                )}
              </DonorCard>
            );
          })}
        </div>
      </div>
      <Disclaimer />
    </>
  );
}
