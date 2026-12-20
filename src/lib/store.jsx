import { createContext, useContext, useEffect, useState } from "react";
import { SEED_DONORS } from "../data/donors.js";

// Simple in-browser store so the demo works with NO backend.
// Later: replace these functions with fetch("/api/...") calls to FastAPI.
const StoreCtx = createContext(null);
export const useStore = () => useContext(StoreCtx);

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function StoreProvider({ children }) {
  const [donors, setDonors] = useState(() => load("ll_donors", SEED_DONORS));
  const [requests, setRequests] = useState(() => load("ll_requests", [
    { id: "demo-r1", group: "O-", hospital: "Demo City Hospital", urgency: "Critical", status: "Open", createdAt: new Date(Date.now() - 35 * 60000).toISOString() },
    { id: "demo-r2", group: "B+", hospital: "Northside Teaching Hospital (Demo)", urgency: "High", status: "Responses received", createdAt: new Date(Date.now() - 2 * 3600000).toISOString() },
    { id: "demo-r3", group: "AB+", hospital: "Greenview Medical Centre (Demo)", urgency: "Normal", status: "Open", createdAt: new Date(Date.now() - 5 * 3600000).toISOString() },
  ]));
  const [reports, setReports] = useState(() => load("ll_reports", [
    { id: "demo-p1", target: "Donor profile: Demo User 014", reason: "Incomplete contact information", at: new Date(Date.now() - 25 * 60000).toISOString(), resolved: false },
    { id: "demo-p2", target: "Request: DEMO-RQ-208", reason: "Possible duplicate request", at: new Date(Date.now() - 90 * 60000).toISOString(), resolved: false },
    { id: "demo-p3", target: "Community post: Demo Post 032", reason: "Needs moderator review", at: new Date(Date.now() - 26 * 3600000).toISOString(), resolved: true },
  ]));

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
  const resetDemo = () => { setDonors(SEED_DONORS); setRequests([]); setReports([]); };

  return (
    <StoreCtx.Provider value={{ donors, requests, reports, addDonor, addRequest, updateRequest, respond, addReport, resolveReport, resetDemo }}>
      {children}
    </StoreCtx.Provider>
  );
}
