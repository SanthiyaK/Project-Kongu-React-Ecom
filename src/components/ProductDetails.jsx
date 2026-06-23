import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/productData";
import "../../ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find((p) => p._id == id);

  return (
    <div className="product-container">
      <div className="product-card">
        <h1>{product.name}</h1>

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <h2>Price: ₹{product.price}</h2>

        <p className="description">
          Description: {product.description}
        </p>

        <button className="cart-btn">
          Add to Cart
        </button>
      </div>
    </div>
  );
}