import { createContext, useContext, useEffect, useState } from "react";
import { SEED_DONORS, SEED_AGE_HOURS } from "../data/donors.js";
import { DEMO_REPORTS, DEMO_REQUESTS } from "../data/moderatorDemo.js";

// Simple in-browser store so the demo works with NO backend.
// Later: replace these functions with fetch("/api/...") calls to FastAPI.
const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

// Demo donors are saved in localStorage, so their timestamps would keep ageing between visits
// (that's how "Updated 328h ago" appeared). Re-base them to "a few hours ago" on every load.
const freshenSeedDonors = (list) =>
  list.map((d) =>
    SEED_AGE_HOURS[d.id] != null
      ? { ...d, updatedAt: new Date(Date.now() - SEED_AGE_HOURS[d.id] * 3600000).toISOString() }
      : d
  );

export function StoreProvider({ children }) {
  const [donors, setDonors] = useState(() => freshenSeedDonors(load("ll_donors", SEED_DONORS)));
  const [requests, setRequests] = useState(() => { const saved = load("ll_requests", null); return saved?.length ? saved : DEMO_REQUESTS; });
  const [reports, setReports] = useState(() => { const saved = load("ll_reports", null); return saved?.length ? saved : DEMO_REPORTS; });

  useEffect(() => localStorage.setItem("ll_donors", JSON.stringify(donors)), [donors]);
  useEffect(() => localStorage.setItem("ll_requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("ll_reports", JSON.stringify(reports)), [reports]);

  const addDonor = (d) => setDonors((p) => [{ ...d, id: "d" + Date.now(), updatedAt: new Date().toISOString() }, ...p]);
  const addRequest = (r) => {
    const req = { ...r, id: "r" + Date.now(), status: "Open", responses: [], createdAt: new Date().toISOString() };
    setRequests((p) => [req, ...p]);
    return req.id;
  };
  const updateRequest = (id, patch) => setRequests((p) => p.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const respond = (id, donorId, answer) =>
    setRequests((p) =>
      p.map((r) => {
        if (r.id !== id) return r;
        const responses = [...r.responses.filter((x) => x.donorId !== donorId), { donorId, answer, at: new Date().toISOString() }];
        const status = r.status === "Open" ? "Responses received" : r.status;
        return { ...r, responses, status };
      })
    );
  const addReport = (rep) => setReports((p) => [{ ...rep, id: "p" + Date.now(), resolved: false, at: new Date().toISOString() }, ...p]);
  const resolveReport = (id) => setReports((p) => p.map((x) => (x.id === id ? { ...x, resolved: true } : x)));
  const resetDemo = () => { setDonors(SEED_DONORS); setRequests(DEMO_REQUESTS); setReports(DEMO_REPORTS); };

  return (
    <StoreCtx.Provider value={{ donors, requests, reports, addDonor, addRequest, updateRequest, respond, addReport, resolveReport, resetDemo }}>
      {children}
    </StoreCtx.Provider>
  );
}
