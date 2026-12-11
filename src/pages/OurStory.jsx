
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import storyBg from "../assets/image/our-story-bg.webp";

function OurStory() {
  return (
    <>
      <Navbar />

      <section
        className="story-page"
        style={{ backgroundImage: `url(${storyBg})` }}
      >
        <div className="story-overlay"></div>

    
        <div className="story-cupcake">🧁</div>

        <div className="story-content">
          <h1>Our Story</h1>

          <div className="story-divider">♡ ───────── ♡</div>

          <p>
            Cakeistic was born from a simple love —
            <br />
            a love for cakes, creativity, and the little moments that matter.
          </p>

          <p>
            What started as a passion in our home kitchen
            <br />
            has grown into a bakery that brings sweetness, happiness,
            <br />
            and a touch of magic to your celebrations.
          </p>

          <p>
            From birthdays to anniversaries, and every sweet occasion in between,
            <br />
            we're here to make your moments even more special.
          </p>

          <h3>Baked with love, always ♡</h3>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default OurStory;
