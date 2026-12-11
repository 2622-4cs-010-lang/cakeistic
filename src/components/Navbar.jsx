
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🧁 Cakeistic
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/menu">Our Collection</NavLink>
        <NavLink to="/customize">Customize Cake</NavLink>
        <NavLink to="/story">Our Story</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <NavLink to="/cart" className="cart-link">
        🛒 Cart
      </NavLink>
    </nav>
  );
}

export default Navbar;
