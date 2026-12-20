import { Link } from "react-router-dom";
import Disclaimer from "../components/Disclaimer.jsx";

const actions = [
  { icon: "⌕", title: "Find a donor", text: "Discover nearby eligible donors using blood group and area filters.", to: "/find", cta: "Explore donors" },
  { icon: "＋", title: "Request blood", text: "Create a structured request and keep track of its progress.", to: "/request", cta: "Create request" },
  { icon: "♡", title: "Become a donor", text: "Register voluntarily and choose your availability and travel radius.", to: "/donate", cta: "Join the network" },
];
export default function Home() {
  return <div className="home-page">
    <section className="hero home-hero"><div className="hero-copy"><span className="hero-kicker"><i /> COMMUNITY-POWERED BLOOD SUPPORT</span><h1>When every moment matters, <em>connection saves lives.</em></h1><p>A privacy-first platform that helps people find potential blood donors, coordinate requests and discover nearby blood banks.</p><div className="hero-actions"><Link to="/request" className="btn hero-primary">Request blood <span>↗</span></Link><Link to="/donate" className="btn secondary">Become a donor</Link></div><div className="hero-trust"><span>●</span> Consent-led · Privacy-conscious · Community focused</div></div><div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-drop">✚</div><div className="hero-float float-top">Donor network <b>● Active</b></div><div className="hero-float float-bottom"><span>♥</span><div><b>Every connection counts</b><small>Help starts nearby</small></div></div><div className="hero-spark spark-one">✦</div><div className="hero-spark spark-two">✧</div></div></section>
    <section className="home-section"><div className="section-intro"><span className="eyebrow">GET STARTED</span><h2>One platform. Three ways to help.</h2><p>Choose the action that best matches what you need right now.</p></div><div className="action-grid">{actions.map((a, i) => <Link to={a.to} className="action-card" key={a.title} style={{"--card-index": i}}><span className="action-icon">{a.icon}</span><span className="action-arrow">↗</span><h3>{a.title}</h3><p>{a.text}</p><strong>{a.cta} <span>→</span></strong></Link>)}</div></section>
    <section className="home-section process-section"><div className="section-intro"><span className="eyebrow">A CLEARER JOURNEY</span><h2>How LifeLink works</h2><p>Simple steps designed to make coordination easier.</p></div><div className="steps"><div className="step"><strong>Share a request</strong><br/>Enter the required blood group, area and urgency.</div><div className="step"><strong>Find a match</strong><br/>Review potential matches based on group and distance.</div><div className="step"><strong>Coordinate safely</strong><br/>Connect through consent-based, human-led follow-up.</div><div className="step"><strong>Confirm directly</strong><br/>Verify eligibility and availability with the donor or centre.</div></div></section>
    <section className="home-cta"><div><span className="eyebrow">LOCAL SUPPORT</span><h2>Looking for a blood bank?</h2><p>Browse the Bengaluru directory and contact a centre to confirm current availability.</p></div><Link to="/blood-banks" className="btn">Explore blood banks <span>↗</span></Link></section>
    <Disclaimer />
  </div>;
}
