import { useNavigate } from "react-router-dom";
import products from "../data/products";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to MyStore 🛍️</h1>
        <p>Best Deals | Latest Products | Fast Delivery</p>
        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card">Electronics</div>
          <div className="category-card">Fashion</div>
          <div className="category-card">Accessories</div>
          <div className="category-card">Gadgets</div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="grid">
          {products.slice(0, 3).map(item => (
            <div
              key={item.id}
              className="card hover-card"
              onClick={() => navigate(`/products/${item.id}`)}
            >
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <button><p>₹{item.price}</p></button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
