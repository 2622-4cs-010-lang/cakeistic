
import { Link } from "react-router-dom";

const categories = [
  { name: "Our Cakes", icon: "🎂", category: "Cakes" },
  { name: "Birthday Cakes", icon: "🎈", category: "Birthday Cakes" },
  { name: "Anniversary Cakes", icon: "💗", category: "Anniversary Cakes" },
  { name: "Event Cakes", icon: "🎉", category: "Events" },
  { name: "Brownies & Brookies", icon: "🍫", category: "Brownies" },
];

function ProductSection() {
  return (
    <section className="category-section">

      <p className="category-subtitle">A LITTLE SOMETHING SWEET</p>

      <h2>Explore Our Creations</h2>

      <p className="category-description">
        Find the perfect treat for every special moment.
      </p>

      <div className="category-grid">

        {categories.map((item) => (
          <Link
            to="/menu"
            key={item.name}
            className="category-card"
          >
            <div className="category-image">
              <span>{item.icon}</span>
            </div>

            <h3>{item.name}</h3>
          </Link>
        ))}

      </div>

    </section>
  );
}

export default ProductSection;
