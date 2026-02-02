import products from "../data/products";
import { Link } from "react-router-dom";
import "./Products.css";

function Products() {
  return (
    <div className="products-page">
      <h2 className="page-title">All Products</h2>

      <div className="products-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>

            <Link to={`/products/${item.id}`} className="details-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
