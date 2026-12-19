
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cart() {

  // Get cart items
  const getCart = () => {
    try {
      return JSON.parse(localStorage.getItem("cakeisticCart") || "[]");
    } catch {
      return [];
    }
  };

  const [cartItems, setCartItems] = useState(getCart);
  const [showCheckout, setShowCheckout] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");

  // Format date using local calendar date
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Calculate tomorrow and day after tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const tomorrowString = formatDate(tomorrow);

  const dayAfterTomorrow = new Date();
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);

  const dayAfterTomorrowString = formatDate(dayAfterTomorrow);

  // Listen for cart updates
  useEffect(() => {
    const updateCart = () => {
      setCartItems(getCart());
    };

    window.addEventListener("cartUpdated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  // Save cart
  const saveCart = (updatedCart) => {
    localStorage.setItem("cakeisticCart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // Change quantity
  const changeQuantity = (index, amount) => {
    const updatedCart = [...cartItems];

    updatedCart[index].cartQuantity += amount;

    if (updatedCart[index].cartQuantity <= 0) {
      updatedCart.splice(index, 1);
    }

    saveCart(updatedCart);
  };

  // Remove item
  const removeItem = (index) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    saveCart(updatedCart);
  };

  // Calculate subtotal
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  // Rs. 300 extra for tomorrow and day after tomorrow
  const urgentFee =
    deliveryDate === tomorrowString ||
    deliveryDate === dayAfterTomorrowString
      ? 300
      : 0;

  // Final bill
  const finalTotal = total + urgentFee;

  // Place order through WhatsApp
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!deliveryDate) {
      alert("Please select your delivery date.");
      return;
    }

    const formData = new FormData(e.currentTarget);

    const customerName = formData.get("customerName");
    const phone = formData.get("phone");
    const address = formData.get("address");

    const orderDetails = cartItems.map((item) => {
      return `${item.name}
Size: ${item.selectedSize || item.quantity || "Standard"}
Flavour: ${item.selectedFlavour || "Not applicable"}
Quantity: ${item.cartQuantity}
Price: Rs. ${item.price * item.cartQuantity}`;
    }).join("\n\n");

    const whatsappMessage = `Hello Cakeistic! I would like to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${phone}
Delivery Address: ${address}
Required Delivery Date: ${deliveryDate}

ORDER DETAILS
${orderDetails}

PAYMENT
Could you please share your available payment methods and account details so I can make the payment?

Please also confirm whether my selected delivery date is available.

Thank you!`;

    const whatsappURL =
      `https://wa.me/923148810770?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <>
      <Navbar />

      <main className="cart-page">

        {!showCheckout ? (
          <>

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <h2>Your cart is empty ♡</h2>
                <p>Explore our collection and add something sweet!</p>
              </div>
            ) : (
              <>
                <div className="cart-items">

                  {cartItems.map((item, index) => (
                    <div
                      className="cart-item"
                      key={`${item.id}-${item.selectedSize || item.quantity}-${item.selectedFlavour || ""}-${index}`}
                    >

                      <div className="cart-item-image">
                        {item.image}
                      </div>

                      <div className="cart-item-details">

                        <h3>{item.name}</h3>

                        <div className="cart-item-info">

                          <span>
                            {item.selectedSize || item.quantity || "Standard"}
                          </span>

                          {item.selectedFlavour && (
                            <span>{item.selectedFlavour}</span>
                          )}

                        </div>

                        <div className="cart-item-actions">

                          <div className="cart-quantity">

                            <button
                              type="button"
                              onClick={() => changeQuantity(index, -1)}
                            >
                              −
                            </button>

                            <span>{item.cartQuantity}</span>

                            <button
                              type="button"
                              onClick={() => changeQuantity(index, 1)}
                            >
                              +
                            </button>

                          </div>

                          <button
                            type="button"
                            className="remove-cart-item"
                            onClick={() => removeItem(index)}
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                      <strong className="cart-item-total">
                        Rs. {item.price * item.cartQuantity}
                      </strong>

                    </div>
                  ))}

                </div>

                <div className="cart-summary">

                  <h2>Order Summary</h2>

                  <div>
                    <span>Subtotal</span>
                    <strong>Rs. {total}</strong>
                  </div>

                  <div>
                    <span>Total Amount</span>
                    <strong>Rs. {total}</strong>
                  </div>

                  <button
                    type="button"
                    className="checkout-btn"
                    onClick={() => setShowCheckout(true)}
                  >
                    Proceed to Checkout
                  </button>

                </div>
              </>
            )}
          </>
        ) : (
          <>
            <h1>Order Confirmation ♡</h1>

            <p>
              Enter your details to continue with your order.
            </p>

            <form
              className="checkout-form"
              onSubmit={handlePlaceOrder}
            >

              <h2>Customer Details</h2>

              <label>Your Name</label>

              <input
                type="text"
                name="customerName"
                placeholder="Enter your full name"
                required
              />

              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />

              <label>Complete Delivery Address</label>

              <textarea
                name="address"
                rows="3"
                placeholder="Enter your complete address"
                required
              />

              <h2>Delivery Date</h2>

              <label>Select Your Required Date</label>

              <input
                type="date"
                name="deliveryDate"
                min={tomorrowString}
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                required
              />

              <p className="checkout-note">
                Orders require advance notice.
                Selecting tomorrow or the day after tomorrow
                adds an urgent order fee of Rs. 300.
                Orders are subject to availability and owner confirmation.
              </p>

              <h2>Bill Summary</h2>

              <div className="checkout-payment-summary">

                <div>
                  <span>Subtotal</span>
                  <strong>Rs. {total}</strong>
                </div>

                <div>
                  <span>Urgent Order Fee</span>
                  <strong>Rs. {urgentFee}</strong>
                </div>

                <div>
                  <span>Final Total</span>
                  <strong>Rs. {finalTotal}</strong>
                </div>

              </div>

              <p className="checkout-note">
                After submitting your order, Cakeistic will share
                the available payment methods and account details
                with you through WhatsApp.
              </p>

              <button
                type="submit"
                className="place-order-btn"
              >
                Order Confirmation and Payment
              </button>

              <button
                type="button"
                className="back-cart-btn"
                onClick={() => setShowCheckout(false)}
              >
                Back to Cart
              </button>

            </form>
          </>
        )}

      </main>

      <Footer />
    </>
  );
}

export default Cart;
