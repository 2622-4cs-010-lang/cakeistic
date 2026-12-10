
import Navbar from "../components/Navbar";
import CustomizeForm from "../components/CustomizeForm";
import Footer from "../components/Footer";

function CustomizeCake() {
  return (
    <>
      <Navbar />

      <section className="customize-hero">
        <h1>Design Your Dream Cake!</h1>

        <p>
          Tell us how you want your cake,
          and we'll make it happen! ♡
        </p>
      </section>

      <CustomizeForm />

      <Footer />
    </>
  );
}

export default CustomizeCake;
