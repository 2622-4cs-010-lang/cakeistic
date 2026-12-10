
import { products } from "../data/products";
import ProductCard from "./ProductCard";

function ProductSection() {
  return (
    <section className="product-section">

      <h2>Our Sweet Creations</h2>

      <p>Made fresh with love, just for you!</p>

      <div className="product-grid">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
}

export default ProductSection;
