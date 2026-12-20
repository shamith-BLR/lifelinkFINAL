import { useStore } from "../lib/store.jsx";

export default function Footer() {
  const { resetDemo } = useStore();
  return (
    <footer className="footer">
      <p>
        LifeLink supports coordination only. It does not replace a hospital, blood bank, clinician or official
        donor-screening process. All inputs and displayed records are fictional and for demo purposes only; they are not real.
      </p>
      <p>IDT Project | Yashwanth M | Shamith P G | Sudeep M | Rakshith R |</p>
      <button className="btn ghost small" onClick={resetDemo}>Reset demo data</button>
    </footer>
  );
}
