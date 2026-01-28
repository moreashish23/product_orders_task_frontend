import { useState } from "react";
import api from "../api/api";

export default function AdminProduct() {
  const [product, setProduct] = useState({
    productName: "",
    price: "",
    quantity: ""
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    api.post("/admin/products", product)
      .then(() => alert("Product added successfully"))
      .catch(() => alert("Failed to add product"));
  };

  return (
    <div>
      <h3>Admin - Add Product</h3>
      <input name="productName" placeholder="Name" onChange={handleChange} />
      <br /><br />
      <input name="price" placeholder="Price" onChange={handleChange} />
      <br /><br />
      <input name="quantity" placeholder="Quantity" onChange={handleChange} />
      <br /><br />
      <button onClick={addProduct}>Add Product</button>
    </div>
  );
}
