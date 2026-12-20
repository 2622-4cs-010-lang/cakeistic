
import { Link } from "react-router-dom";
import pic16 from "../assets/image/pic16.jpeg";
import pic27 from "../assets/image/pic27.jpeg";
import pic18 from "../assets/image/pic18.jpeg";
import pic4 from "../assets/image/pic4.jpeg";
import pic34 from "../assets/image/pic34.jpg";

const categories = [
  { name: "Our Cakes", image: pic16, category: "Cakes" },
  { name: "Birthday Cakes", image: pic4, category: "Birthday Cakes" },
  { name: "Anniversary Cakes", image: pic18, category: "Anniversary Cakes" },
  { name: "Other Celebrations", image: pic27, category: "Events" },
  { name: "Brownies & Brookies", image: pic34, category: "Brownies" },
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
            <div className={`category-image category-image-${item.category.replaceAll(" ", "-")}`}>
              <img src={item.image} alt={item.name} />
            </div>

            <h3>{item.name}</h3>
          </Link>
        ))}

      </div>

    </section>
  );
}

export default ProductSection;
