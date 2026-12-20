import { Link } from "react-router-dom";
import Disclaimer from "../components/Disclaimer.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find the right donor. Faster. Safer. Closer.</h1>
        <p>A privacy-first, location-aware donor discovery and request coordination platform.</p>
        <Link to="/request" className="btn">Request blood</Link>
        <Link to="/donate" className="btn secondary">Become a donor</Link>
        <Link to="/find" className="btn secondary">Browse donors</Link>
      </section>

      <h2>How it works</h2>
      <div className="steps">
        <div className="step interactive-card"><strong>Requester</strong><br />Enters blood group, hospital, area, urgency</div>
        <div className="step interactive-card"><strong>Request API</strong><br />Validates fields, rate-limits and stores</div>
        <div className="step interactive-card"><strong>Match engine</strong><br />Filters group, radius, availability</div>
        <div className="step interactive-card"><strong>Donor response</strong><br />Accepts or declines; contact controlled</div>
        <div className="step interactive-card"><strong>Human handoff</strong><br />Contact donor / authorised blood bank</div>
      </div>

      <h2>Built for three roles</h2>
      <div className="grid cols-3">
        <div className="card interactive-card"><h3>Requester / Family</h3><p>Create a structured request, see relevant matches, track status.</p></div>
        <div className="card interactive-card"><h3>Voluntary Donor</h3><p>Register with consent, set radius and availability, pause anytime.</p></div>
        <div className="card interactive-card"><h3>Blood Bank / Moderator</h3><p>Review reports, keep centre details updated, monitor abuse.</p></div>
      </div>

      <Disclaimer />
    </>
  );
}
