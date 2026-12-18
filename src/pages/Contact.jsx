
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import whatsappLogo from "../assets/image/img1.jpg";
import instagramLogo from "../assets/image/img2.jpg";


function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        <div className="contact-heading">
          <p className="contact-subtitle">WE'RE JUST A MESSAGE AWAY</p>
          <h1>Let's Get in Touch</h1>
          <p>
            Have a question or a cake idea in mind?
            We'd love to hear from you!
          </p>
        </div>

        <div className="contact-cards">

          {/* WHATSAPP */}
          <div className="contact-card">
            <div className="contact-icon">
              <img src={whatsappLogo} alt="WhatsApp" />
            </div>
            <h2>WhatsApp Us</h2>
            <p>
              Contact us directly for orders,
              enquiries and cake details.
            </p>
            <a
              href="https://wa.me/923148810770"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* INSTAGRAM DM */}
          <div className="contact-card">
            <div className="contact-icon">
              <img src={instagramLogo} alt="Instagram DM" />
            </div>
            <h2>DM Us on Instagram</h2>
            <p>
              Send us a direct message to discuss
              your cake ideas and orders.
            </p>
            <a
              href="https://ig.me/m/cakeistic._"
              target="_blank"
              rel="noreferrer"
            >
              Send a DM
            </a>
          </div>

          {/* INSTAGRAM PROFILE */}
          <div className="contact-card">
            <div className="contact-icon">
              <img src={instagramLogo} alt="Instagram" />
            </div>
            <h2>Visit Our Instagram</h2>
            <p>
              Explore our previous cake creations
              and follow our baking journey.
            </p>
            <a
              href="https://www.instagram.com/cakeistic._/"
              target="_blank"
              rel="noreferrer"
            >
              Visit Profile
            </a>
          </div>

        </div>

        <div className="contact-note">
          <span>♡</span>
          Every cake is made with love, just for you.
          <span>♡</span>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
