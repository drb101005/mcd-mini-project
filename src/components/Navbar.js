import React from 'react';
import { Link } from 'react-router-dom'; // <-- Added import
import './Navbar.css'

export default function Navbar({ cartCount = 0, onCartClick }) {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          McD<span className="dot">.</span>
        </Link>
        <nav className="nav-links">
          <Link to="/menu">Menu</Link>
          <Link
            to="/cart"
            onClick={(e) => {
              e.preventDefault();
              onCartClick();
            }}
          >
            Cart ({cartCount})
          </Link>
        </nav>
      </div>
    </header>
  );
}
