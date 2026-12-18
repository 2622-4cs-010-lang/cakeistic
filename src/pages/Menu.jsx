
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { products } from "../data/products";

const categories = [
  "Cakes",
  "Birthday Themed Cakes",
  "Anniversary Cakes",
  "Events",
  "Brownies and Brookies",
];

const categoryMapping = {
  Cakes: ["Cakes"],
  "Birthday Themed Cakes": ["Birthday Cakes"],
  "Anniversary Cakes": ["Anniversary Cakes"],
  Events: ["Events"],
  "Brownies and Brookies": ["Brownies", "Brookies"],
};

const flavours = [
  "Chocolate Fudge",
  "Vanilla",
  "Pineapple",
  "Coffee",
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("Cakes");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedFlavour, setSelectedFlavour] = useState("Chocolate Fudge");

  const [message, setMessage] = useState("");

  // Automatically hide success message after 3 seconds
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  // Get products belonging to selected category
  const filteredProducts = products.filter((product) =>
    categoryMapping[activeCategory].includes(product.category)
  );

  // Get available sizes for each product
  const getSizes = (product) => {
    if (product.sizes) {
      return product.sizes;
    }

    return [
      {
        size: product.quantity || "Standard",
        price: product.price,
      },
    ];
  };

  // Open cake size and flavour selection
  const handleAddClick = (product) => {
    setSelectedProduct(product);
    setSelectedSize(getSizes(product)[0].size);
    setSelectedFlavour("Chocolate Fudge");
    setMessage("");
  };

  // Save selected cake to cart
  const handleConfirmAdd = () => {
    if (!selectedProduct || !selectedSize || !selectedFlavour) {
      return;
    }

    const selectedSizeDetails = getSizes(selectedProduct).find(
      (item) => item.size === selectedSize
    );

    if (!selectedSizeDetails) {
      return;
    }

    const cartItem = {
      ...selectedProduct,
      price: selectedSizeDetails.price,
      selectedSize: selectedSize,
      selectedFlavour: selectedFlavour,
      cartQuantity: 1,
    };

    const existingCart = JSON.parse(
      localStorage.getItem("cakeisticCart") || "[]"
    );

    const existingItemIndex = existingCart.findIndex(
      (item) =>
        item.id === cartItem.id &&
        item.selectedSize === cartItem.selectedSize &&
        item.selectedFlavour === cartItem.selectedFlavour
    );

    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].cartQuantity += 1;
    } else {
      existingCart.push(cartItem);
    }

    localStorage.setItem(
      "cakeisticCart",
      JSON.stringify(existingCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));

    setSelectedProduct(null);
    setMessage(`${selectedProduct.name} added to cart successfully!`);
  };

  // Add brownies and brookies directly
  const handleSimpleAdd = (product) => {
    const cartItem = {
      ...product,
      cartQuantity: 1,
    };

    const existingCart = JSON.parse(
      localStorage.getItem("cakeisticCart") || "[]"
    );

    const existingItemIndex = existingCart.findIndex(
      (item) => item.id === product.id
    );

    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].cartQuantity += 1;
    } else {
      existingCart.push(cartItem);
    }

    localStorage.setItem(
      "cakeisticCart",
      JSON.stringify(existingCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));

    setMessage(`${product.name} added to cart successfully!`);
  };

  // Identify cake products
  const isCake = (product) =>
    ["Cakes", "Birthday Cakes", "Anniversary Cakes", "Events"].includes(
      product.category
    );

  return (
    <>
      <Navbar />

      <main className="collection-page">

        <div className="collection-heading">
          <p className="collection-subtitle">MADE WITH LOVE</p>

          <h1>Our Collection</h1>

          <p>
            Explore our collection of cakes and treats,
            lovingly created for your special moments.
          </p>
        </div>

        <div className="collection-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "active" : ""}
              onClick={() => {
                setActiveCategory(category);
                setMessage("");
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <section className="collection-products">

          <h2>{activeCategory}</h2>

          {message && (
            <div className="cart-success-message" role="status">
              <span>✓</span> {message}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <div className="product-grid">

              {filteredProducts.map((product) => (
                <div className="product-card" key={`${product.id}-${product.category}`}>

                  <div className="product-image">
                    {product.image}
                  </div>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  {product.sizes ? (
                    <div className="product-sizes">
                      {product.sizes.map((item) => (
                        <p key={item.size}>
                          <strong>{item.size}:</strong>{" "}
                          Rs. {item.price}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p>
                      <strong>{product.quantity}:</strong>{" "}
                      Rs. {product.price}
                    </p>
                  )}

                  <button
                    type="button"
                    className="add-to-cart-btn"
                    onClick={() =>
                      isCake(product)
                        ? handleAddClick(product)
                        : handleSimpleAdd(product)
                    }
                  >
                    Add to Cart
                  </button>

                </div>
              ))}

            </div>
          ) : (
            <p className="collection-empty">
              New creations coming soon!
            </p>
          )}

        </section>

      </main>

      {/* CAKE SIZE AND FLAVOUR SELECTION */}

      {selectedProduct && (
        <div className="selection-overlay">

          <div className="selection-modal">

            <button
              type="button"
              className="close-selection"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <h2>{selectedProduct.name}</h2>

            <p>Select your cake size and flavour.</p>

            {/* SIZE SELECTION */}

            <div className="selection-group">
              <h3>Select Cake Size</h3>

              {getSizes(selectedProduct).map((item) => (
                <label
                  key={item.size}
                  className="selection-option"
                >
                  <input
                    type="radio"
                    name="cakeSize"
                    value={item.size}
                    checked={selectedSize === item.size}
                    onChange={() => setSelectedSize(item.size)}
                  />

                  <span>
                    {item.size} - Rs. {item.price}
                  </span>
                </label>
              ))}
            </div>

            {/* FLAVOUR SELECTION */}

            <div className="selection-group">
              <h3>Select Cake Flavour</h3>

              {flavours.map((flavour) => (
                <label
                  key={flavour}
                  className="selection-option"
                >
                  <input
                    type="radio"
                    name="cakeFlavour"
                    value={flavour}
                    checked={selectedFlavour === flavour}
                    onChange={() => setSelectedFlavour(flavour)}
                  />

                  <span>{flavour}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              className="confirm-add-btn"
              onClick={handleConfirmAdd}
            >
              Confirm and Add to Cart
            </button>

          </div>

        </div>
      )}

      <Footer />
    </>
  );
}

export default Menu;
