import { NavLink, Link } from "react-router-dom";

const links = [
  ["/find", "Find Donors"],
  ["/request", "Request Blood"],
  ["/donate", "Become a Donor"],
  ["/blood-banks", "Blood Banks"],
  ["/moderator", "Moderator"],
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">🩸 LifeLink</Link>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => "link" + (isActive ? " active" : "")}>
            {label}
          </NavLink>
        ))}
        <span className="spacer" />
        <Link to="/request" className="btn small">Need blood now</Link>
      </div>
    </header>
  );
}
