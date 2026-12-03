import React from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen p-8 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-[#f8f9fa] text-gray-900'}`}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
        
        {cart.length === 0 ? (
          <p>Your cart is empty. <Link to="/products" className="text-indigo-500 font-medium">Go Shopping</Link></p>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className={`flex items-center gap-4 p-4 rounded-2xl mb-4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
                <img src={item.thumbnail} className="w-20 h-20 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-500">${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 bg-gray-100 rounded">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500"><i className="fa-solid fa-trash"></i></button>
              </div>
            ))}
            <div className="text-right mt-6">
              <h2 className="text-2xl font-bold">Total: ${cartTotal.toFixed(2)}</h2>
              <Link to="/checkout" className="inline-block mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition">Proceed to Checkout</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;