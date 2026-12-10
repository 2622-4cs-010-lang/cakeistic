
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        🧁 Cakeistic
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/customize">Customize Cake</Link>
        <Link to="/preorders">Pre-orders</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/cart" className="cart-link">
        🛒 Cart
      </Link>

    </nav>
  );
}

export default Navbar;
