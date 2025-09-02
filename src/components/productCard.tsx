// import React from "react";
import "../styles/productCard.css";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  inCart: boolean;
  toggleCart: () => void;
};

function ProductCard({
  name,
  price,
  image,
  inCart,
  toggleCart,
}: ProductCardProps) {
  return (
    <div className={`product-card ${inCart ? "disabled" : ""}`}>
      <img src={image} alt={name} className="product-image" />
      <h2>{name}</h2>
      <p className="product-price">Rp {price.toLocaleString()}</p>

      <div className="switch-container">
        <p className="switch-label">{inCart ? "In Cart" : "Add to Cart"}</p>
        <label className="switch">
          <input type="checkbox" checked={inCart} onChange={toggleCart} />
          <span className="slider" />
        </label>
      </div>
    </div>
  );
}

export default ProductCard;
