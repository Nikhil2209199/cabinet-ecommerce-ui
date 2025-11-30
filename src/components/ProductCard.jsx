import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card product-card shadow-sm">

        <img
          src={product.image}
          className="card-img-top product-img"
          alt={product.name}
        />

        <div className="card-body text-center">
          <h5 className="product-title">{product.name}</h5>
          <p className="product-price">₹{product.price}</p>

          <button className="btn btn-primary btn-sm mt-2 w-100">
            View Product
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
