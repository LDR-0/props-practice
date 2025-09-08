import React from "react";

function SimpleProductCard({ name, price }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>{price} €</p>
    </div>
  );
}

export default SimpleProductCard;
