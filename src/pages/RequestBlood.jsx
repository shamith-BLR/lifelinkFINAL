import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AREAS, BLOOD_GROUPS } from "../data/areas.js";
import { useStore } from "../lib/store.jsx";
import Disclaimer from "../components/Disclaimer.jsx";

export default function RequestBlood() {
  const { addRequest } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ group: "O+", hospital: "", area: AREAS[0].name, units: 1, urgency: "Urgent", contactName: "", contactPhone: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.hospital.trim().length < 3) return setErr("Please enter the hospital name.");
    if (!/^\d{10}$/.test(f.contactPhone)) return setErr("Enter a 10-digit contact number.");
    if (f.units < 1 || f.units > 10) return setErr("Units must be between 1 and 10.");
    const id = addRequest({ ...f, units: +f.units });
    nav(`/requests/${id}`);
  };

  return (
    <>
      <h1>Create a blood request</h1>
      <form className="card" onSubmit={submit}>
        <div className="row">
          <label>Blood group
            <select value={f.group} onChange={set("group")}>{BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}</select>
          </label>
          <label>Units needed
            <input type="number" min="1" max="10" value={f.units} onChange={set("units")} />
          </label>
        </div>
        <label>Hospital
          <input value={f.hospital} onChange={set("hospital")} placeholder="e.g. City General Hospital" />
        </label>
        <div className="row">
          <label>Area
            <select value={f.area} onChange={set("area")}>{AREAS.map((a) => <option key={a.name}>{a.name}</option>)}</select>
          </label>
          <label>Urgency
            <select value={f.urgency} onChange={set("urgency")}><option>Critical (within hours)</option><option>Urgent</option><option>Planned</option></select>
          </label>
        </div>
        <div className="row">
          <label>Your name<input value={f.contactName} onChange={set("contactName")} /></label>
          <label>Your phone<input inputMode="numeric" value={f.contactPhone} onChange={set("contactPhone")} placeholder="10 digits" /></label>
        </div>
        {err && <div className="badge bad">{err}</div>}
        <button className="btn" type="submit">Create request &amp; see matches</button>
      </form>
      <Disclaimer />
    </>
  );
}
