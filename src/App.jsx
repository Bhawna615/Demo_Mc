import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import HistoricalBackground from "./pages/HistoricalBackground"; // new page
import ProfileAtGlance from "./pages/ProfileAtGlance"; // existing page
import LatestNews from "./pages/LatestNews";
import NoticeBoard from "./pages/NoticeBoard";
import LoginPage from "./AdminModule/login"; // new admin login page
import AdminDashboard from "./AdminModule/AdminDashboard"; // new admin dashboard page
import ActsRules from "./pages/ActsRules"; // new Acts & Rules page
import Tender from "./pages/Tender"; // new Tender page
import DownloadForms from "./pages/DownloadForms"; // new Download Forms page
import Contact from "./pages/Contact"; // Contact page
import Rti from "./pages/Rti"; // RTI page
import Gallery from "./pages/Gallery";
import Award from "./pages/Award";
import SmartCity from "./pages/SmartCity";
import ContactUs from "./pages/contactUs";
function App() {
  return (
    <Router>
      <Header />
      {/* <LatestNews />
      <NoticeBoard /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/historical-background" element={<HistoricalBackground />} />
        <Route path="/profile-at-a-glance" element={<ProfileAtGlance />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/ActsRules" element={<ActsRules />} />
          <Route path="/Tender" element={<Tender />} />
          <Route path="/DownloadForms" element={<DownloadForms />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Rti" element={<Rti />} /> 
          <Route path="/Gallery" element={<Gallery/>} />
          <Route path="/Awards" element={<Award/>} />
          <Route path="/SmartCity" element={<SmartCity/>} />
          <Route path="/contactus" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
