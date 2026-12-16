
import { Link } from "react-router-dom";
import heroCake from "../assets/image/hero-cake.avif";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 247, 250, 0.35), rgba(255, 247, 250, 0.35)), url(${heroCake})`
      }}
    >
      <div className="hero-text">

        <p className="tagline">
          A LITTLE BIT OF SWEETNESS
        </p>

        <h1>
          Freshly Baked,
          <br />
          Made With Love.
        </h1>

        <p>
          Beautiful cakes and delightful treats
          made to make your special moments sweeter.
        </p>

        <Link to="/menu" className="primary-btn">
          Explore Our Menu
        </Link>

      </div>
    </section>
  );
}

export default Hero;
