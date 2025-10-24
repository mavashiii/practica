import React from 'react';
import ProductCard from './ProductCard';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      title: 'стульчик добрый',
      price: 11999,
      image: '/public/image copy 2.png',
    },
    {
      id: 2,
      title: 'столик злой',
      price: 70010,
      image: '/public/image.png',
    },
    {
      id: 3,
      title: 'хлебница',
      price: 2990,
      image: '/public/image copy 3.png',
    },
  ];

  return (
    <div className="app">
      <h1>Каталог товаров</h1>
      <div className="product-list">
        {products.map(product => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
