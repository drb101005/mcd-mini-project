import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/pages/Home';
import Menu from './components/pages/Menu';
import Cart from './components/pages/Cart';
import data from './data';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const changeQty = (id, qty) => {
    if (qty < 1) return;
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty } : p))
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="app-root">
      <Navbar
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        onCartClick={() => navigate('/cart')}
      />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home onOrder={() => navigate('/menu')} />} />
          <Route path="/menu" element={<Menu items={data} addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                remove={removeFromCart}
                changeQty={changeQty}
                total={total}
                clearCart={clearCart}
              />
            }
          />
          <Route path="*" element={<Home onOrder={() => navigate('/menu')} />} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} McD Mini Project — made for demo
      </footer>
    </div>
  );
}

// ✅ Add the missing export!
export default App;
