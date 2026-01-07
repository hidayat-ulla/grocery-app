import React from "react";

export default function Cart({ cart, increment, decrement, remove }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.name}</span>
            <div>
              <button onClick={() => decrement(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increment(item.id)}>+</button>
            </div>
            <span>Rs {item.price * item.qty}</span>
            <button onClick={() => remove(item.id)} className="remove">Remove</button>
          </div>
        ))
      )}
      <h3>Total: Rs {total}</h3>
    </div>
  );
}
