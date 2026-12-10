
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="simple-page">
        <h1>Get in Touch</h1>

        <p>
          We'd love to hear from you!
        </p>

        <p>Email: hello@cakeistic.com</p>
        <p>Location: Karachi, Pakistan</p>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
