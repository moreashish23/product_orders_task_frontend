import { useEffect, useState } from "react";
import api from "../api/api";

const USER_ID = 1;

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/user/products")
      .then(res => setProducts(res.data))
      .catch(() => alert("Failed to load products"));
  }, []);

  const addToCart = (productId) => {
    api.post(`/user/cart/${USER_ID}`, {
      productId,
      quantity: 1
    })
    .then(() => alert("Added to cart"))
    .catch(err => alert(err.response?.data?.message));
  };

  return (
    <div>
      <h3>User - Products</h3>
      {products.map(p => (
        <div key={p.productId} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p><b>{p.productName}</b></p>
          <p>Price: ₹{p.price}</p>
          <p>Available: {p.quantity}</p>
          <button onClick={() => addToCart(p.productId)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
