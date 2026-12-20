import { useState } from "react";
import { useStore } from "../lib/store.jsx";

const initials = ["AM", "RK", "DS", "NP"];
const updates = [
  { label: "Donor network", title: "24 donors recently active", detail: "Availability refreshed across 8 service areas.", icon: "◎" },
  { label: "Request monitoring", title: "6 requests need attention", detail: "Two high-priority requests are awaiting responses.", icon: "＋" },
  { label: "Community safety", title: "Reports are being reviewed", detail: "Keep contact details and consent information protected.", icon: "✓" },
];
export default function Moderator() {
  const { reports, requests, resolveReport, resetDemo } = useStore();
  const [toasts, setToasts] = useState([]);
  const [active, setActive] = useState(0);
  const notify = (message) => {
    const id = Date.now();
    setToasts((items) => [...items, { id, message }]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3600);
  };
  const handleResolve = (id) => { resolveReport(id); notify("Report marked as resolved"); };
  const openReports = reports.filter((r) => !r.resolved).length;
  const critical = requests.filter((r) => /critical/i.test(r.urgency)).length;
  return (
    <div className="moderator-page">
      <div className="moderator-heading">
        <div><span className="eyebrow">LIFELINK / OPERATIONS</span><h1>Moderator dashboard</h1><p className="muted">A clear view of community safety, requests and platform activity.</p></div>
        <div className="moderator-team"><div className="avatar-fan" aria-label="Moderator team">{initials.map((v, i) => <span key={v} style={{ "--i": i }}>{v}</span>)}</div><div><strong>Review team</strong><small>4 moderators online</small></div></div>
      </div>
      <div className="demo-banner"><span className="demo-dot" /> Demonstration workspace <span>All names and records shown here are fictional sample data.</span><button className="text-button" onClick={() => { resetDemo(); notify("Demo data restored"); }}>Reset demo data ↻</button></div>
      <section className="focus-stage" aria-label="Dashboard overview">
        <div className="focus-copy"><span className="eyebrow">TODAY AT A GLANCE</span><h2>Keep every connection moving.</h2><p>Prioritise urgent requests, review reports and help maintain a trusted donor community.</p></div>
        <div className="metric-grid">
          <article className="metric-card"><span>Open reports</span><strong>{openReports.toString().padStart(2, '0')}</strong><small>Awaiting review</small></article>
          <article className="metric-card"><span>Active requests</span><strong>{requests.length.toString().padStart(2, '0')}</strong><small>Across the network</small></article>
          <article className="metric-card metric-alert"><span>Critical urgency</span><strong>{critical.toString().padStart(2, '0')}</strong><small>Prioritise these first</small></article>
        </div>
      </section>
      <section className="moderator-section">
        <div className="section-heading"><div><span className="eyebrow">LIVE OVERVIEW</span><h2>Community pulse</h2></div><div className="carousel-controls"><button className="icon-button" aria-label="Previous card" onClick={() => setActive((active + updates.length - 1) % updates.length)}>‹</button><button className="icon-button" aria-label="Next card" onClick={() => setActive((active + 1) % updates.length)}>›</button></div></div>
        <div className="pulse-carousel">{updates.map((item, i) => <button key={item.label} className={`pulse-card ${i === active ? 'is-active' : ''} ${i === (active + 1) % updates.length ? 'is-next' : ''}`} onClick={() => setActive(i)}><span className="pulse-icon">{item.icon}</span><span className="eyebrow">{item.label}</span><strong>{item.title}</strong><small>{item.detail}</small></button>)}</div>
      </section>
      <section className="moderator-section">
        <div className="section-heading"><div><span className="eyebrow">SAFETY QUEUE</span><h2>Reports <span className="count-pill">{openReports} open</span></h2></div><span className="muted">Review and resolve community flags</span></div>
        <div className="table-shell"><table><thead><tr><th>Reported item</th><th>Reason</th><th>Submitted</th><th>Status / action</th></tr></thead><tbody>
          {reports.map((r) => <tr key={r.id}><td><strong>{r.target}</strong></td><td>{r.reason}</td><td>{new Date(r.at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td><td>{r.resolved ? <span className="badge ok">✓ Resolved</span> : <button className="btn small resolve-btn" onClick={() => handleResolve(r.id)}>Resolve report <span>✓</span></button>}</td></tr>)}
          {!reports.length && <tr><td colSpan="4" className="muted">No reports to review.</td></tr>}
        </tbody></table></div>
      </section>
      <section className="moderator-section requests-section">
        <div className="section-heading"><div><span className="eyebrow">REQUEST MONITOR</span><h2>Blood requests</h2></div><span className="muted">{requests.length} sample records</span></div>
        <div className="table-shell"><table><thead><tr><th>Reference</th><th>Blood group</th><th>Hospital</th><th>Urgency</th><th>Status</th></tr></thead><tbody>
          {requests.map((r) => <tr key={r.id}><td><strong>#{r.id.replace('demo-req-', 'LL-')}</strong></td><td><span className="blood-chip">{r.group}</span></td><td>{r.hospital}</td><td><span className={`badge ${/critical/i.test(r.urgency) ? 'bad' : /high/i.test(r.urgency) ? 'warn' : ''}`}>{r.urgency}</span></td><td><span className="status-label">{r.status}</span></td></tr>)}
          {!requests.length && <tr><td colSpan="5" className="muted">No requests recorded.</td></tr>}
        </tbody></table></div>
      </section>
      <div className="toast-stack" aria-live="polite" aria-atomic="false">{toasts.map((toast) => <div className="toast" key={toast.id}><span>✓</span>{toast.message}<button aria-label="Dismiss notification" onClick={() => setToasts((items) => items.filter((item) => item.id !== toast.id))}>×</button></div>)}</div>
    </div>
  );
}
