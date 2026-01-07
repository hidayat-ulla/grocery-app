import React, { useState } from "react";
import "./App.css";
import { products as productData } from "./data/products";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increment = (id) => setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item));
  const decrement = (id) => setCart(cart.map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item).filter(item => item.qty > 0));
  const remove = (id) => setCart(cart.filter(item => item.id !== id));

  return (
    <div className="app">
      <Header cartCount={cart.length} />
      <div className="main">
        <div className="product-section">
          {productData.map((prod) => (
            <ProductCard key={prod.id} product={prod} addToCart={addToCart} />
          ))}
        </div>
        <div className="cart-section">
          <Cart cart={cart} increment={increment} decrement={decrement} remove={remove} />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
