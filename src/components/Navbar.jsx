import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { cartCount, wishlistCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className={`p-4 flex justify-between items-center shadow-sm sticky top-0 z-50 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm">F</div>
        Forma
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
        <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
        <Link to="/products" className="hover:text-indigo-600 transition">Products</Link>
        <Link to="/" className="hover:text-indigo-600 transition">Categories</Link>
        <Link to="/cart" className="hover:text-indigo-600 transition">Cart</Link>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-indigo-600 transition"><i className="fa-solid fa-magnifying-glass"></i></button>
        <Link to="/profile" className="text-gray-500 hover:text-indigo-600 transition"><i className="fa-regular fa-user"></i></Link>
        <Link to="/cart" className="relative text-gray-500 hover:text-indigo-600 transition">
          <i className="fa-solid fa-cart-shopping"></i>
          {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{cartCount}</span>}
        </Link>
        <button onClick={toggleTheme} className="text-gray-500 hover:text-indigo-600 transition">
          <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;