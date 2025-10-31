import React, { useState } from "react";
import ProductList from "./components/ProductList";
import CartItems from "./components/CartItem";
import { useSelector } from "react-redux";
import "./App.css"; // ✅ Import custom CSS

function App() {
  const [showCart, setShowCart] = useState(false);

  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      {/* ---------- Header ---------- */}
      <header className="header">
        <h1 className="logo">🌿 e-Plant Shopping</h1>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          🛒 Cart <span className="cart-count">{totalItems}</span>
        </button>
      </header>

      {/* ---------- Main Section ---------- */}
      <main className="main-content">
        {showCart ? (
          <CartItems onContinueShopping={() => setShowCart(false)} />
        ) : (
          <ProductList />
        )}
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <p>© 2025 e-Plant Shopping. Built with 💚 React + Redux.</p>
      </footer>
    </div>
  );
}

export default App;
