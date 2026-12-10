
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cart() {
  return (
    <>
      <Navbar />

      <section className="simple-page">
        <h1>Your Shopping Cart</h1>
        <p>Your selected bakery treats will appear here.</p>
      </section>

      <Footer />
    </>
  );
}

export default Cart;
