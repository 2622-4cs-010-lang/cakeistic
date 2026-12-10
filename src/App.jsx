
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import CustomizeCake from "./pages/CustomizeCake";
import PreOrders from "./pages/PreOrders";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/customize" element={<CustomizeCake />} />
      <Route path="/preorders" element={<PreOrders />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
