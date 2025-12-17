import { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  const [isAdding, setIsAdding] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    addToCart(product);
    
    // Show success animation
    setShowNotification(true);
    
    setTimeout(() => {
      setIsAdding(false);
      setShowNotification(false);
    }, 1000);
  };

  return (
    <div className="card">
      {showNotification && (
        <div className="add-notification">✓ Added to Cart!</div>
      )}
      <div className="card-image-container">
        <img src={product.image} alt={product.name} />
        <div className="card-overlay">
          <span className="quick-view">👁️ Quick View</span>
        </div>
      </div>
      <div className="card-content">
        <h3>{product.name}</h3>
        <div className="price-container">
          <p className="price">₹ {product.price.toLocaleString()}</p>
          <span className="price-label">Best Price</span>
        </div>
        <div className="rating">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <span className="rating-text">(4.5)</span>
        </div>
        <button 
          onClick={handleAddToCart} 
          disabled={isAdding}
          className={`add-to-cart-btn ${isAdding ? 'adding' : ''}`}
        >
          {isAdding ? (
            <>
              <span className="spinner"></span>
              Adding...
            </>
          ) : (
            <>
              🛒 Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}


export default ProductCard;