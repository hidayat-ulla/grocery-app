import React from "react";

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <h1>Grocery App</h1>
      <div className="cart-info">Cart: {cartCount} items</div>
    </header>
  );
}
