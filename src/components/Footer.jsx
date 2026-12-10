
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <h2>Cakeistic</h2>

      <p>Baked with love, served with happiness. ♡</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/customize">Customize Cake</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="copyright">
        © 2026 Cakeistic. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
