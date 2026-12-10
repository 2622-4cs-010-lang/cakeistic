
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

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

      <div className="hero-art">
        <span>🏡</span>
        <p>Welcome to our little bakery!</p>
      </div>

    </section>
  );
}

export default Hero;
