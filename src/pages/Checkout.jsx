import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartTotal } = useCart();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', address: '', payment: 'card' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    navigate('/profile');
  };

  return (
    <div className={`min-h-screen p-8 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-[#f8f9fa] text-gray-900'}`}>
      <div className={`max-w-lg mx-auto p-6 rounded-2xl shadow-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Full Name" className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`} onChange={e => setForm({...form, name: e.target.value})} />
          <input type="text" placeholder="Address" className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`} onChange={e => setForm({...form, address: e.target.value})} />
          <select className={`w-full p-3 rounded-xl border ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`} onChange={e => setForm({...form, payment: e.target.value})}>
            <option value="card">Credit Card</option>
            <option value="cash">Cash on Delivery</option>
          </select>
          <div className="flex justify-between font-bold text-lg"><span>Order Total:</span> <span>${cartTotal.toFixed(2)}</span></div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition">Place Order</button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;