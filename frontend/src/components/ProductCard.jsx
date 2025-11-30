import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description.substring(0, 80)}...</p>
        <div className="product-footer">
          <span className="product-price">₹{product.price.toFixed(2)}</span>
          <button onClick={handleAddToCart} className="btn-add">
            Add to Cart
          </button>
        </div>
        {product.stock > 0 ? (
          <span className="stock-status in-stock">In Stock: {product.stock}</span>
        ) : (
          <span className="stock-status out-of-stock">Out of Stock</span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
