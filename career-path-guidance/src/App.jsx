import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Career from "./pages/Career";
import Mpc from "./pages/Mpc";
import Bipc from "./pages/Bipc";
import Connect from "./pages/Connect";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
        <Route path="/mpc" element={<Mpc />} />
        <Route path="/bipc" element={<Bipc />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;