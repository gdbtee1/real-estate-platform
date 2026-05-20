import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Listings from "./pages/Listings";
import Property from "./pages/Property";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router basename="/real-estate-platform">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/property/:id" element={<Property />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}