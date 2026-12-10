
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <span>{product.image}</span>
      </div>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <p className="product-quantity">
        {product.quantity}
      </p>

      <h4>
        Rs. {product.price.toLocaleString()}
      </h4>

      <button className="add-btn">
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
