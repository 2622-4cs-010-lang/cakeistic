
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        🧁 Cakeistic
      </Link>

      <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/menu" onClick={closeMenu}>Our Collection</NavLink>
        <NavLink to="/customize" onClick={closeMenu}>Customize Cake</NavLink>
        <NavLink to="/story" onClick={closeMenu}>Our Story</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

        <NavLink to="/cart" className="mobile-cart" onClick={closeMenu}>
          🛒 Cart
        </NavLink>
      </div>

      <NavLink to="/cart" className="cart-link desktop-cart">
        🛒 Cart
      </NavLink>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}

export default Navbar;
