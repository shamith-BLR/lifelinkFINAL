import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import FindDonors from "./pages/FindDonors.jsx";
import RequestBlood from "./pages/RequestBlood.jsx";
import RequestStatus from "./pages/RequestStatus.jsx";
import DonorRegister from "./pages/DonorRegister.jsx";
import BloodBanks from "./pages/BloodBanks.jsx";
import Moderator from "./pages/Moderator.jsx";
import MagneticButtons from "./components/MagneticButtons.jsx";

export default function App() {
  const location = useLocation();
  return (
    <>
      <MagneticButtons />
      <Navbar />
      <main className="container">
        <div className="route-transition" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/find" element={<FindDonors />} />
          <Route path="/request" element={<RequestBlood />} />
          <Route path="/requests/:id" element={<RequestStatus />} />
          <Route path="/donate" element={<DonorRegister />} />
          <Route path="/blood-banks" element={<BloodBanks />} />
          <Route path="/moderator" element={<Moderator />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}
