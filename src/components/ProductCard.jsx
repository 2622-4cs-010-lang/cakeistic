
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">
        {typeof product.image === "string" && product.image.startsWith("/") ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        ) : typeof product.image === "string" && product.image.startsWith("http") ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        )}
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
      </div>

    </div>
  );
}

export default ProductCard;
