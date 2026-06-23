import React from "react";
import { products } from "../data/productData";
import { Link } from "react-router-dom";
import "../../Product.css";

export default function Products() {
  return (
    <>
      <h1 className="heading">Products</h1>
  
      <div className="products-container">
        {products.map((item) => (
          <Link
            to={`/mapproduct/${item._id}`}
            key={item._id}
            className="product-link"
          >
            <div className="product-card">
              <img
                src={item.image}
                alt={item.name}
                className="product-image"
              />

              <h2>{item.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}