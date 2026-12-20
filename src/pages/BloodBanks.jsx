import { useMemo, useState } from "react";
import MapView from "../components/MapView.jsx";
import { BLOOD_BANKS } from "../data/donors.js";
import { AREAS } from "../data/areas.js";

export default function BloodBanks() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => BLOOD_BANKS.filter((b) => `${b.name} ${b.area} ${b.address}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <section className="banks-page">
      <div className="page-intro"><span className="eyebrow">LIFELINK DIRECTORY</span><h1>Blood banks near Bengaluru</h1><p>Explore ten listed blood centres and their approximate locations. Contact a centre directly to confirm current stock, compatibility, timings and availability.</p></div>
      <div className="banks-toolbar"><div><strong>{filtered.length} centres</strong><span className="muted"> · Bengaluru directory</span></div><label className="bank-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search centre or area…" aria-label="Search blood banks" /></label></div>
      <div className="banks-layout">
        <div className="map-box banks-map"><MapView center={AREAS[0]} banks={filtered} zoom={11} /></div>
        <div className="banks-list">
          {filtered.map((b, i) => <article className="bank-card" key={b.id} style={{"--card-index": i}}>
            <div className="bank-card-icon" aria-hidden="true">✚</div><div className="bank-card-content"><div className="bank-card-top"><strong>{b.name}</strong><span className="bank-number">{String(i + 1).padStart(2, "0")}</span></div><p>{b.address}</p><div className="bank-card-bottom"><span className="bank-area"><span aria-hidden="true">⌖</span>{b.area}</span>{b.phone && <a href={`tel:${b.phone.replace(/[^+\d]/g, "")}`}>Call centre ↗</a>}</div></div>
          </article>)}
          {!filtered.length && <div className="card empty-state">No centres match that search. Try another name or area.</div>}
        </div>
      </div>
      <p className="directory-note">Directory information is provided for demonstration and discovery only. Map pins are approximate; details and blood availability may change. Always verify directly with the facility before travelling.</p>
    </section>
  );
}
