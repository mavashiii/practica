import React, { useState } from 'react';
import './App.css'; 

function ProductCard({ title, price, image }) {
  const [count, setCount] = useState(0);

  const handleAddToCart = () => {
    setCount(prev => prev + 1);
  };
o
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />
      <h2>{title}</h2>
      <p>Цена: {price} ₽</p>
      <button onClick={handleAddToCart}>Добавить в корзину</button>
      <p>Количество: {count}</p>
    </div>
  );
}

export default ProductCard;
