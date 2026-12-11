
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import CustomizeCake from "./pages/CustomizeCake";
import OurStory from "./pages/OurStory";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/customize" element={<CustomizeCake />} />
      <Route path="/story" element={<OurStory />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
