import { useState } from "react";
import { AREAS, BLOOD_GROUPS } from "../data/areas.js";
import { useStore } from "../lib/store.jsx";
import Disclaimer from "../components/Disclaimer.jsx";

export default function DonorRegister() {
  const { addDonor } = useStore();
  const [f, setF] = useState({ name: "", phone: "", group: "O+", area: AREAS[0].name, radius: 10, consent: false });
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!f.consent) return setErr("Consent is required to appear in search.");
    if (!otpSent) { setOtpSent(true); setErr(""); return; } // DEMO: replace with real OTP / SMS provider
    if (otp !== "123456") return setErr("Demo OTP is 123456.");
    const a = AREAS.find((x) => x.name === f.area);
    // Privacy: store only the AREA centre with small random jitter, never an exact address
    const jitter = () => (Math.random() - 0.5) * 0.01;
    addDonor({ name: f.name.trim().split(" ")[0] + " " + (f.name.trim().split(" ")[1]?.[0] || "") + ".", group: f.group, area: f.area, lat: a.lat + jitter(), lng: a.lng + jitter(), available: true, consent: true });
    setDone(true);
  };

  if (done) return <div className="card"><h2>Thank you! 🎉</h2><p>You are now searchable. You can pause or delete your profile at any time.</p></div>;

  return (
    <>
      <h1>Become a donor</h1>
      <form className="card" onSubmit={submit}>
        <label>Full name<input required value={f.name} onChange={set("name")} /></label>
        <label>Phone (kept private)<input required value={f.phone} onChange={set("phone")} /></label>
        <div className="row">
          <label>Blood group<select value={f.group} onChange={set("group")}>{BLOOD_GROUPS.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label>Area<select value={f.area} onChange={set("area")}>{AREAS.map((a) => <option key={a.name}>{a.name}</option>)}</select></label>
        </div>
        <label>Travel radius: {f.radius} km<input type="range" min="2" max="30" value={f.radius} onChange={set("radius")} /></label>
        <label className="check">
          <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
          I consent to being shown as a potential donor (approximate area only). I understand I can pause, withdraw consent or delete my profile at any time.
        </label>
        {otpSent && <label>Enter OTP sent to your phone (demo: 123456)<input value={otp} onChange={(e) => setOtp(e.target.value)} /></label>}
        {err && <div className="badge bad">{err}</div>}
        <button className="btn">{otpSent ? "Verify & register" : "Send verification code"}</button>
      </form>
      <Disclaimer />
    </>
  );
}
