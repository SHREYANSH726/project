import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} />
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;
