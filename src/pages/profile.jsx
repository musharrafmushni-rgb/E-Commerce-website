import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Profile = () => {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen p-8 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-[#f8f9fa] text-gray-900'}`}>
      <div className={`max-w-md mx-auto p-6 rounded-2xl shadow-md text-center ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-100" alt="User" />
        <h1 className="text-2xl font-bold">Musharraf</h1>
        <p className="text-gray-500">musharraf@example.com</p>
        
        <h2 className="text-xl font-bold mt-8 mb-4">Order History</h2>
        <div className={`text-left p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <p className="text-sm font-medium">Order #1001 - $250.00</p>
          <p className="text-xs text-green-500 font-semibold">Delivered</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;