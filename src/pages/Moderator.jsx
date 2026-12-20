import { useStore } from "../lib/store.jsx";

export default function Moderator() {
  const { reports, requests, resolveReport } = useStore();
  return (
    <>
      <h1>Moderator dashboard</h1>
      <p className="muted">All reports and requests shown here are fictional seeded records for the college demo. In production this page must be protected by login and role checks.</p>
      <div className="demo-callout">Demo data only — these reports and requests do not represent real people, hospitals or incidents.</div>
      <h3>Reports ({reports.filter((r) => !r.resolved).length} open)</h3>
      <table>
        <thead><tr><th>Target</th><th>Reason</th><th>When</th><th>Status</th></tr></thead>
        <tbody>
          {reports.length === 0 && <tr><td colSpan="4" className="muted">No reports yet.</td></tr>}
          {reports.map((r) => (
            <tr key={r.id}>
              <td>{r.target}</td><td>{r.reason}</td><td>{new Date(r.at).toLocaleString()}</td>
              <td>{r.resolved ? <span className="badge ok">Resolved</span> : <button className="btn small" onClick={() => resolveReport(r.id)}>Resolve</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 style={{ marginTop: 24 }}>All requests ({requests.length})</h3>
      <table>
        <thead><tr><th>Group</th><th>Hospital</th><th>Urgency</th><th>Status</th></tr></thead>
        <tbody>
          {requests.map((r) => (<tr key={r.id}><td>{r.group}</td><td>{r.hospital}</td><td>{r.urgency}</td><td>{r.status}</td></tr>))}
        </tbody>
      </table>
    </>
  );
}
