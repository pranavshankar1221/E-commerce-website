import { useState } from "react";

function Cart({ cart, removeFromCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [notification, setNotification] = useState("");
  const [removingItem, setRemovingItem] = useState(null);
  
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleRemoveItem = (itemId) => {
    setRemovingItem(itemId);
    setTimeout(() => {
      removeFromCart(itemId);
      setRemovingItem(null);
    }, 300);
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(""), 3000);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setIsCheckingOut(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          products: cart,
          totalAmount: total
        })
      });

      const data = await response.json();
      if (response.ok) {
        showNotification("🎉 Order placed successfully!", "success");
        // Clear cart after successful order
        cart.forEach(item => removeFromCart(item.id));
      } else {
        showNotification(data.message || "Failed to place order", "error");
      }
    } catch (error) {
      showNotification("Network error. Please try again.", "error");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="cart">
      {notification && (
        <div className={`cart-notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
      
      <div className="cart-header">
        <h3>🛒 Shopping Cart</h3>
        {cart.length > 0 && (
          <span className="item-count">{itemCount} items</span>
        )}
      </div>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <p>Your cart is empty</p>
          <span className="empty-cart-subtitle">Add some products to get started!</span>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div 
                className={`cart-item ${removingItem === item.id ? 'removing' : ''}`} 
                key={item.id}
              >
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">Qty: {item.qty}</span>
                </div>
                <div className="item-actions">
                  <span className="item-price">₹ {(item.price * item.qty).toLocaleString()}</span>
                  <button 
                    onClick={() => handleRemoveItem(item.id)}
                    className="remove-btn"
                    disabled={removingItem === item.id}
                  >
                    {removingItem === item.id ? "⏳" : "🗑️"}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="total-section">
              <div className="subtotal">
                <span>Subtotal:</span>
                <span>₹ {total.toLocaleString()}</span>
              </div>
              <div className="shipping">
                <span>Shipping:</span>
                <span className="free">FREE</span>
              </div>
              <div className="total">
                <span>Total:</span>
                <span>₹ {total.toLocaleString()}</span>
              </div>
            </div>
            
            <button 
              className={`checkout ${isCheckingOut ? 'processing' : ''}`}
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? (
                <>
                  <span className="checkout-spinner"></span>
                  Processing...
                </>
              ) : (
                <>
                  💳 Checkout Now
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}


export default Cart;
